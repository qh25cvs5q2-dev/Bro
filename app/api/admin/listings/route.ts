import { NextResponse } from 'next/server';

import { getAllListings, getUserById } from '@/lib/db';
import type { ListingStatus } from '@/lib/types';

function parseStatusParam(status: string | null): ListingStatus[] {
  const normalized = (status ?? 'ALL').toUpperCase();

  if (normalized === 'ALL') {
    return ['PENDING', 'ACTIVE', 'REJECTED', 'DELETED'];
  }

  if (normalized === 'PENDING' || normalized === 'ACTIVE' || normalized === 'REJECTED') {
    return [normalized];
  }

  if (normalized === 'DELETED') {
    return ['DELETED'];
  }

  return ['PENDING', 'ACTIVE', 'REJECTED'];
}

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

    const { searchParams } = new URL(req.url);
    const statuses = parseStatusParam(searchParams.get('status'));

    const listings = await getAllListings({ statuses, includeDeleted: true });

    return NextResponse.json({ ok: true, listings });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unauthorized' },
      { status: 403 }
    );
  }
}
