import { NextRequest, NextResponse } from 'next/server';
import { createAdminSession, verifyPassword } from '@/lib/admin-auth';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 8;

// Keep login rate limiting resilient when a production database was provisioned
// without all Prisma migrations having been applied. This DDL is idempotent.
async function ensureLoginAttemptTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "AdminLoginAttempt" (
      "ipAddress" TEXT NOT NULL,
      "attempts" INTEGER NOT NULL DEFAULT 0,
      "windowStartedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL,
      CONSTRAINT "AdminLoginAttempt_pkey" PRIMARY KEY ("ipAddress")
    )
  `);
  await prisma.$executeRawUnsafe(`
    CREATE INDEX IF NOT EXISTS "AdminLoginAttempt_windowStartedAt_idx"
    ON "AdminLoginAttempt"("windowStartedAt")
  `);
}

async function registerAttempt(ipAddress: string) {
  await ensureLoginAttemptTable();
  const now = new Date();
  const windowStart = new Date(now.getTime() - WINDOW_MS);
  const rows = await prisma.$queryRaw<Array<{ attempts: number }>>`
    INSERT INTO "AdminLoginAttempt" ("ipAddress", "attempts", "windowStartedAt", "updatedAt")
    VALUES (${ipAddress}, 1, ${now}, ${now})
    ON CONFLICT ("ipAddress") DO UPDATE SET
      "attempts" = CASE
        WHEN "AdminLoginAttempt"."windowStartedAt" <= ${windowStart} THEN 1
        ELSE "AdminLoginAttempt"."attempts" + 1
      END,
      "windowStartedAt" = CASE
        WHEN "AdminLoginAttempt"."windowStartedAt" <= ${windowStart} THEN ${now}
        ELSE "AdminLoginAttempt"."windowStartedAt"
      END,
      "updatedAt" = ${now}
    RETURNING "attempts"
  `;
  return rows[0]?.attempts ?? MAX_ATTEMPTS + 1;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  const forwardedHost = request.headers.get('x-forwarded-host') || request.headers.get('host') || '';
  const defaultProto = forwardedHost.startsWith('localhost') || forwardedHost.startsWith('127.0.0.1') ? 'http' : 'https';
  const forwardedProto = request.headers.get('x-forwarded-proto') || defaultProto;
  const expectedOrigin = `${forwardedProto}://${forwardedHost}`;
  if (origin && origin !== expectedOrigin) {
    return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
  }

  const ip = (request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for') || 'unknown')
    .split(',')[0].trim().slice(0, 64);

  try {
    const attempts = await registerAttempt(ip);
    if (attempts > MAX_ATTEMPTS) {
      return NextResponse.json({ error: 'تعداد تلاش‌ها بیش از حد مجاز است. کمی بعد دوباره تلاش کنید.' }, { status: 429 });
    }

    const body = await request.json();
    const email = String(body.email ?? '').trim().toLowerCase();
    const password = String(body.password ?? '');
    if (!email || !password || password.length > 256) {
      return NextResponse.json({ error: 'ایمیل و رمز عبور معتبر وارد کنید.' }, { status: 400 });
    }

    const user = await prisma.adminUser.findUnique({ where: { email } });
    if (!user || !user.active || !(await verifyPassword(password, user.passwordHash))) {
      return NextResponse.json({ error: 'اطلاعات ورود صحیح نیست.' }, { status: 401 });
    }

    await prisma.adminLoginAttempt.deleteMany({ where: { ipAddress: ip } });
    await createAdminSession(user.id);
    await prisma.adminUser.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
    return NextResponse.json({ user: { name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    // Keep the client response generic, but preserve the real cause in Vercel Function Logs.
    console.error('[admin-login] Login request failed:', error);
    return NextResponse.json({ error: 'خطای داخلی سرور.' }, { status: 500 });
  }
}
