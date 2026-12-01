import { NextRequest, NextResponse } from 'next/server';
import { destroyAdminSession, getAdminSession, hashPassword, verifyPassword } from '@/lib/admin-auth';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'برای ادامه دوباره وارد پنل شوید.' }, { status: 401 });

  try {
    const body = await request.json();
    const currentPassword = String(body.currentPassword ?? '');
    const email = String(body.email ?? '').trim().toLowerCase();
    const newPassword = String(body.newPassword ?? '');

    if (!currentPassword) {
      return NextResponse.json({ error: 'رمز عبور فعلی الزامی است.' }, { status: 400 });
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ error: 'ایمیل معتبر وارد کنید.' }, { status: 400 });
    }
    if (newPassword && (newPassword.length < 12 || newPassword.length > 256)) {
      return NextResponse.json({ error: 'رمز عبور جدید باید حداقل ۱۲ کاراکتر داشته باشد.' }, { status: 400 });
    }
    if (!newPassword && email === session.email) {
      return NextResponse.json({ error: 'ایمیل یا رمز عبور جدیدی وارد کنید.' }, { status: 400 });
    }

    const user = await prisma.adminUser.findUnique({ where: { id: session.id } });
    if (!user || !user.active || !(await verifyPassword(currentPassword, user.passwordHash))) {
      return NextResponse.json({ error: 'رمز عبور فعلی صحیح نیست.' }, { status: 401 });
    }

    const updated = await prisma.adminUser.update({
      where: { id: user.id },
      data: {
        email,
        ...(newPassword ? { passwordHash: await hashPassword(newPassword) } : {}),
      },
      select: { id: true, email: true, name: true },
    });

    // Revoke every session after changing account credentials; require a fresh login.
    await prisma.adminSession.deleteMany({ where: { userId: user.id } });
    await destroyAdminSession();

    return NextResponse.json({ ok: true, user: updated, reauthenticate: true });
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
      return NextResponse.json({ error: 'این ایمیل قبلاً برای حساب دیگری ثبت شده است.' }, { status: 409 });
    }
    return NextResponse.json({ error: 'به‌روزرسانی حساب انجام نشد.' }, { status: 500 });
  }
}
