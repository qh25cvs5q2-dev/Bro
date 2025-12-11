'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

import type { Listing } from '@/lib/types';

import { useDebouncedValue } from './useDebouncedValue';

type SearchResponse = {
  query: string;
  results: Listing[];
  suggestions: string[];
  cached: boolean;
};

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Listing[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const debouncedQuery = useDebouncedValue(query, 180);

  const cache = useRef(new Map<string, SearchResponse>());
  const abortRef = useRef<AbortController | null>(null);

  const normalized = useMemo(() => debouncedQuery.trim().toLowerCase(), [debouncedQuery]);

  useEffect(() => {
    if (normalized.length < 2) {
      setResults([]);
      setSuggestions([]);
      setLoading(false);
      return;
    }

    const cached = cache.current.get(normalized);
    if (cached) {
      setResults(cached.results);
      setSuggestions(cached.suggestions);
      setOpen(true);
      setLoading(false);
      return;
    }

    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;

    setLoading(true);

    void (async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(normalized)}`,
          {
            signal: ac.signal,
            headers: {
              Accept: 'application/json'
            }
          }
        );

        if (!res.ok) return;

        const data = (await res.json()) as SearchResponse;
        cache.current.set(normalized, data);
        setResults(data.results);
        setSuggestions(data.suggestions);
        setOpen(true);
      } catch (err) {
        if (!ac.signal.aborted) {
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [normalized]);

  return (
    <div style={{ display: 'grid', gap: 10, position: 'relative' }}>
      <label style={{ display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ fontWeight: 700 }}>Search</div>
          <div style={{ color: 'var(--muted)', fontSize: 13 }}>
            Tip: type <span className="kbd">bi</span> or <span className="kbd">vi</span>
          </div>
        </div>
        <input
          className="input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 100)}
          placeholder="Search listings…"
          inputMode="search"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={open}
        />
      </label>

      {open && (loading || results.length > 0 || suggestions.length > 0) ? (
        <div
          className="card"
          style={{
            position: 'absolute',
            top: 88,
            left: 0,
            right: 0,
            padding: 12,
            display: 'grid',
            gap: 12
          }}
        >
          {loading ? <div style={{ color: 'var(--muted)' }}>Searching…</div> : null}

          {suggestions.length > 0 ? (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {suggestions.map((s) => (
                <button
                  key={s}
                  className="button"
                  style={{ padding: '6px 10px', borderRadius: 999, fontSize: 13 }}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setQuery(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          ) : null}

          {results.length > 0 ? (
            <div style={{ display: 'grid', gap: 10 }}>
              {results.slice(0, 5).map((r) => (
                <Link
                  key={r.id}
                  href={`/listings/${r.id}`}
                  className="button"
                  style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {r.title}
                  </span>
                  <span style={{ color: 'var(--muted)' }}>{r.priceCHF.toFixed(0)} CHF</span>
                </Link>
              ))}
            </div>
          ) : !loading && normalized.length >= 2 ? (
            <div style={{ color: 'var(--muted)' }}>No results.</div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
