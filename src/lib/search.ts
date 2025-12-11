import type { Listing } from './types';

import { getAllListings } from './db';
import { TtlCache } from './ttlCache';

function normalize(s: string) {
  return s.trim().toLowerCase();
}

const searchCache = new TtlCache<string, Listing[]>(60_000);
const suggestionCache = new TtlCache<string, string[]>(60_000);

export async function searchListings(query: string, limit = 20) {
  const q = normalize(query);
  if (!q) return { results: [], cached: false };

  const cached = searchCache.get(q);
  if (cached) return { results: cached.slice(0, limit), cached: true };

  const all = await getAllListings();
  const results = all
    .filter((l) => {
      const haystack = normalize(`${l.title} ${l.description} ${l.location}`);
      return haystack.includes(q);
    })
    .slice(0, limit);

  searchCache.set(q, results);
  return { results, cached: false };
}

export async function autocomplete(query: string, limit = 8) {
  const q = normalize(query);
  if (q.length < 2) return { suggestions: [], cached: false };

  const cached = suggestionCache.get(q);
  if (cached) return { suggestions: cached.slice(0, limit), cached: true };

  const all = await getAllListings();
  const candidates = new Set<string>();

  for (const l of all) {
    const titleTokens = normalize(l.title)
      .split(/[^a-z0-9äöüéèàç]+/gi)
      .filter(Boolean);

    for (const t of titleTokens) {
      if (t.startsWith(q)) candidates.add(t);
    }
  }

  const suggestions = Array.from(candidates).sort().slice(0, limit);
  suggestionCache.set(q, suggestions);
  return { suggestions, cached: false };
}
