import { NextResponse } from 'next/server';

import { autocomplete, searchListings } from '@/lib/search';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') ?? '';

  const [{ results, cached: cachedResults }, { suggestions, cached: cachedSuggestions }] =
    await Promise.all([searchListings(q), autocomplete(q)]);

  const res = NextResponse.json({
    query: q,
    results,
    suggestions,
    cached: cachedResults && cachedSuggestions
  });

  // Small CDN/browser cache + SWR to smooth out hot queries and reduce server load.
  res.headers.set('Cache-Control', 'public, max-age=30, stale-while-revalidate=120');

  return res;
}
