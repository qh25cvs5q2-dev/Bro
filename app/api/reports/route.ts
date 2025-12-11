import { NextResponse } from 'next/server';

import { addReport } from '@/lib/db';

export async function POST(req: Request) {
  const body = (await req.json()) as {
    targetType?: 'listing' | 'seller';
    targetId?: string;
    reason?: string;
  };

  if (!body.targetType || !body.targetId || !body.reason?.trim()) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const report = await addReport({
    targetType: body.targetType,
    targetId: body.targetId,
    reason: body.reason.trim().slice(0, 500),
    userAgent: req.headers.get('user-agent') ?? undefined
  });

  return NextResponse.json({ ok: true, report });
}
