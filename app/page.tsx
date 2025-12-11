import Link from 'next/link';
import { apiFetch } from '../lib/api';
import type { ListingWithComputed } from '../lib/types';
import { ListingCard } from '../components/ListingCard';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const data = await apiFetch<{ items: ListingWithComputed[] }>('/api/listings/featured');

  return (
    <div>
      <h1 className="pageTitle">Featured listings</h1>
      <p className="muted">Discover what’s new, or use advanced filters to find exactly what you need.</p>

      <div style={{ display: 'flex', gap: 10, margin: '14px 0' }}>
        <Link className="button" href="/listings">
          Browse listings
        </Link>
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
        <p className="muted">No featured listings yet.</p>
      )}
    </div>
  );
}
