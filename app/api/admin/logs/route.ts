import { NextResponse } from 'next/server';

import { getAdminLogs, getUserById } from '@/lib/db';

async function assertAdmin(req: Request) {
  const adminId = req.headers.get('x-user-id') ?? '';
  if (!adminId) {
    throw new Error('Missing x-user-id');
  }
  const user = await getUserById(adminId);
  if (!user || user.role !== 'admin') {
    throw new Error('Admin privileges required');
  }
  return user;
}

export async function GET(req: Request) {
  try {
    await assertAdmin(req);
    const logs = await getAdminLogs();
    return NextResponse.json({ ok: true, logs });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unauthorized' },
      { status: 403 }
    );
  }
}
