import { ListingCard } from '@/components/ListingCard';
import { SearchBar } from '@/components/SearchBar';
import { getAllListings } from '@/lib/db';

export default async function HomePage() {
  const listings = await getAllListings();

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <section className="card" style={{ padding: 16 }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Fast marketplace, built for trust</h1>
        <p style={{ marginTop: 8, marginBottom: 0, color: 'var(--muted)' }}>
          Images are optimized and lazy-loaded. Search is debounced + cached. No ad clutter.
        </p>
      </section>

      <section className="card" style={{ padding: 16 }}>
        <SearchBar />
      </section>

      <section>
        <h2 style={{ margin: '0 0 12px' }}>Latest listings</h2>
        <div className="grid">
          {listings.map((listing, idx) => (
            <div key={listing.id} className="listItem">
              <ListingCard listing={listing} priorityImage={idx === 0} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
