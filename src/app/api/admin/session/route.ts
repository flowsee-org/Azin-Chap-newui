import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';

export async function GET() {
  const user = await getAdminSession();
  return NextResponse.json({ authenticated: Boolean(user), user });
}
