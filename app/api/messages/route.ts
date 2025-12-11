import { NextResponse } from 'next/server';

import { getConversationMessages, getMessageThreads, sendMessage } from '@/lib/db';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get('userId') ?? '';

  if (!userId) {
    return NextResponse.json({ error: 'userId is required' }, { status: 400 });
  }

  const listingId = searchParams.get('listingId');
  const withUserId = searchParams.get('with');

  if (listingId && withUserId) {
    try {
      const messages = await getConversationMessages({
        userId,
        listingId,
        withUserId,
        markRead: true
      });
      return NextResponse.json({ ok: true, messages });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : 'Failed to fetch messages' },
        { status: 400 }
      );
    }
  }

  const box = searchParams.get('box');
  if (box !== 'inbox' && box !== 'outbox') {
    return NextResponse.json(
      { error: 'box must be either inbox or outbox' },
      { status: 400 }
    );
  }

  try {
    const threads = await getMessageThreads({ userId, box });
    return NextResponse.json({ ok: true, threads });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to fetch threads' },
      { status: 400 }
    );
  }
}

export async function POST(req: Request) {
  const body = (await req.json()) as {
    listingId?: string;
    senderId?: string;
    recipientId?: string;
    content?: string;
  };

  if (!body.listingId || !body.senderId || !body.recipientId || !body.content) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  try {
    const message = await sendMessage({
      listingId: body.listingId,
      senderId: body.senderId,
      recipientId: body.recipientId,
      content: body.content
    });

    return NextResponse.json({ ok: true, message });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to send message' },
      { status: 400 }
    );
  }
}
