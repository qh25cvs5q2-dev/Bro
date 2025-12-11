import { NextResponse } from 'next/server';

import { addListing, getSellerById } from '@/lib/db';
import { assessListingAuthenticity } from '@/lib/authenticity';
import { assessSpam } from '@/lib/spam';

export async function POST(req: Request) {
  const body = (await req.json()) as {
    sellerId?: string;
    title?: string;
    description?: string;
    location?: string;
    priceCHF?: number;
    imageUrl?: string;
  };

  if (
    !body.sellerId ||
    !body.title ||
    !body.description ||
    !body.location ||
    typeof body.priceCHF !== 'number' ||
    !body.imageUrl
  ) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const seller = await getSellerById(body.sellerId);
  if (!seller) {
    return NextResponse.json({ error: 'Unknown sellerId' }, { status: 400 });
  }

  const spam = assessSpam({ title: body.title, description: body.description });
  if (spam.isSpam) {
    return NextResponse.json(
      { error: 'Listing rejected as spam', reasons: spam.reasons },
      { status: 400 }
    );
  }

  const listing = await addListing({
    sellerId: body.sellerId,
    title: body.title.trim().slice(0, 120),
    description: body.description.trim().slice(0, 2000),
    location: body.location.trim().slice(0, 80),
    priceCHF: Math.max(0, Math.round(body.priceCHF)),
    imageUrl: body.imageUrl
  });

  const authenticity = assessListingAuthenticity(listing);

  return NextResponse.json({ ok: true, listing, authenticity });
}
