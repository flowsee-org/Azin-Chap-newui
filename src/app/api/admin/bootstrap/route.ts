import { NextRequest, NextResponse } from 'next/server';
import { hashPassword } from '@/lib/admin-auth';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const setupKey = process.env.ADMIN_SETUP_KEY;
  if (!setupKey || request.headers.get('x-setup-key') !== setupKey) {
    return NextResponse.json({ error: 'Setup is disabled or unauthorized.' }, { status: 404 });
  }

  const existingAdmins = await prisma.adminUser.count();
  if (existingAdmins > 0) {
    return NextResponse.json({ error: 'An admin account already exists.' }, { status: 409 });
  }

  const body = await request.json();
  const email = String(body.email ?? '').trim().toLowerCase();
  const name = String(body.name ?? '').trim();
  const password = String(body.password ?? '');
  if (!/^\S+@\S+\.\S+$/.test(email) || !name || password.length < 12 || password.length > 256) {
    return NextResponse.json({ error: 'Provide a valid email, name, and password of at least 12 characters.' }, { status: 400 });
  }

  const user = await prisma.adminUser.create({
    data: { email, name, passwordHash: await hashPassword(password), role: 'SUPER_ADMIN' },
    select: { id: true, email: true, name: true },
  });
  return NextResponse.json({ user }, { status: 201 });
}
