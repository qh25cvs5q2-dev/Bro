import Link from 'next/link';
import { apiFetch } from '../../lib/api';
import type { ListingsResponse } from '../../lib/types';
import { ListingCard } from '../../components/ListingCard';
import { ListingsFilters } from '../../components/ListingsFilters';

export const dynamic = 'force-dynamic';

function first(v: string | string[] | undefined) {
  if (!v) return undefined;
  return Array.isArray(v) ? v[0] : v;
}

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const params = new URLSearchParams();

  const keys = [
    'q',
    'category',
    'location',
    'minPrice',
    'maxPrice',
    'createdAfter',
    'createdBefore',
    'sort',
    'lat',
    'lng',
    'radiusKm',
    'page',
    'pageSize',
  ];

  for (const k of keys) {
    const v = first(searchParams[k]);
    if (typeof v === 'string' && v.length) params.set(k, v);
  }

  const data = await apiFetch<ListingsResponse>(`/api/listings?${params.toString()}`);

  const baseParams = new URLSearchParams(params);
  baseParams.delete('page');

  const page = data.page;
  const pageSize = data.pageSize;
  const totalPages = Math.max(1, Math.ceil(data.total / pageSize));

  const hrefForPage = (p: number) => {
    const next = new URLSearchParams(baseParams);
    next.set('page', String(p));
    return `/listings?${next.toString()}`;
  };

  const prevHref = page > 1 ? hrefForPage(page - 1) : null;
  const nextHref = page < totalPages ? hrefForPage(page + 1) : null;

  return (
    <div>
      <h1 className="pageTitle">Browse listings</h1>

      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr' }}>
        <ListingsFilters />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
          <p className="muted" style={{ margin: 0 }}>
            {data.total.toLocaleString()} result{data.total === 1 ? '' : 's'}
          </p>
          <Link className="buttonSecondary" href="/listings/new">
            Create listing
          </Link>
        </div>

        {data.items.length ? (
          <div className="grid">
            {data.items.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        ) : (
          <p className="muted">No listings match your filters.</p>
        )}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', alignItems: 'center' }}>
          {prevHref ? (
            <Link className="buttonSecondary" href={prevHref}>
              ← Previous
            </Link>
          ) : (
            <span />
          )}

          <p className="muted" style={{ margin: 0 }}>
            Page {page} / {totalPages}
          </p>

          {nextHref ? (
            <Link className="buttonSecondary" href={nextHref}>
              Next →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>
    </div>
  );
}
