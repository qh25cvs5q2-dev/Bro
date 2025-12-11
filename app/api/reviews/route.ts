import { NextResponse } from 'next/server';

import { addReview, getReviewsForSeller, getSellerRatingSummary } from '@/lib/db';
import { assessSpam } from '@/lib/spam';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const sellerId = searchParams.get('sellerId');
  if (!sellerId) {
    return NextResponse.json({ error: 'Missing sellerId' }, { status: 400 });
  }

  const [reviews, rating] = await Promise.all([
    getReviewsForSeller(sellerId),
    getSellerRatingSummary(sellerId)
  ]);

  return NextResponse.json({ sellerId, rating, reviews });
}

export async function POST(req: Request) {
  const body = (await req.json()) as {
    sellerId?: string;
    authorName?: string;
    rating?: number;
    comment?: string | null;
  };

  if (!body.sellerId || !body.authorName || !body.rating) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const rating = Math.max(1, Math.min(5, Math.round(body.rating))) as 1 | 2 | 3 | 4 | 5;

  const comment = body.comment?.trim() ? body.comment.trim().slice(0, 800) : null;

  if (comment) {
    const spam = assessSpam({ title: body.authorName, description: comment });
    if (spam.isSpam) {
      return NextResponse.json(
        { error: 'Review looks like spam', reasons: spam.reasons },
        { status: 400 }
      );
    }
  }

  const review = await addReview({
    sellerId: body.sellerId,
    authorName: body.authorName.trim().slice(0, 40),
    rating,
    comment
  });

  return NextResponse.json({ ok: true, review });
}
