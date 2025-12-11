import { NextResponse } from 'next/server';

import { moderateListing } from '@/lib/db';

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = (await req.json()) as {
    action?: 'approve' | 'reject' | 'delete';
    reason?: string;
  };

  const adminId = req.headers.get('x-user-id') ?? '';
  if (!adminId) {
    return NextResponse.json(
      { error: 'Missing x-user-id' },
      { status: 403 }
    );
  }

  if (!body.action) {
    return NextResponse.json({ error: 'action is required' }, { status: 400 });
  }

  try {
    const listing = await moderateListing({
      listingId: params.id,
      action: body.action,
      reason: body.reason,
      adminId
    });

    return NextResponse.json({ ok: true, listing });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to moderate listing' },
      { status: 400 }
    );
  }
}
