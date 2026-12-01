import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { cookies, headers } from 'next/headers';
import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';

const scrypt = promisify(scryptCallback);
const COOKIE_NAME = 'azhin_admin_session';
const SESSION_DAYS = 7;

/**
 * Scheme-agnostic same-origin check. Behind a reverse proxy the request origin
 * may be computed as http:// while the browser sends https://, so we compare hosts.
 */
export function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const originUrl = new URL(origin);
    const host = request.headers.get('host');
    return !host || originUrl.host === host;
  } catch {
    return false;
  }
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const derived = (await scrypt(password, salt, 64)) as Buffer;
  return `scrypt:${salt.toString('hex')}:${derived.toString('hex')}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [algorithm, saltHex, hashHex] = stored.split(':');
  if (algorithm !== 'scrypt' || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, 'hex');
  const actual = (await scrypt(password, Buffer.from(saltHex, 'hex'), expected.length)) as Buffer;
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function createAdminSession(userId: string) {
  const token = randomBytes(32).toString('base64url');
  const tokenHash = createHash('sha256').update(token).digest('hex');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const requestHeaders = await headers();

  await prisma.adminSession.create({
    data: {
      userId,
      tokenHash,
      expiresAt,
      userAgent: requestHeaders.get('user-agent')?.slice(0, 500),
      ipAddress: requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim().slice(0, 64),
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });
}

export async function getAdminSession() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;

  const tokenHash = createHash('sha256').update(token).digest('hex');
  const session = await prisma.adminSession.findUnique({
    where: { tokenHash },
    include: { user: { select: { id: true, email: true, name: true, role: true, active: true } } },
  });

  if (!session || session.expiresAt <= new Date() || !session.user.active) {
    if (session) await prisma.adminSession.delete({ where: { id: session.id } }).catch(() => undefined);
    return null;
  }
  return { id: session.user.id, email: session.user.email, name: session.user.name, role: session.user.role };
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) throw new Error('UNAUTHORIZED');
  return session;
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (token) {
    const tokenHash = createHash('sha256').update(token).digest('hex');
    await prisma.adminSession.deleteMany({ where: { tokenHash } });
  }
  cookieStore.delete(COOKIE_NAME);
}
