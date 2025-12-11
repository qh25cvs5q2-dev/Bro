import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiFetch, ApiError } from '../../../lib/api';
import type { Listing } from '../../../lib/types';
import { ListingStatusActions } from '../../../components/ListingStatusActions';

export const dynamic = 'force-dynamic';

export default async function ListingDetailPage({ params }: { params: { id: string } }) {
  let listing: Listing;

  try {
    listing = await apiFetch<Listing>(`/api/listings/${params.id}`);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return notFound();
    throw err;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <h1 className="pageTitle" style={{ marginBottom: 0 }}>
          {listing.title}
        </h1>
        <Link className="buttonSecondary" href="/listings">
          Back to results
        </Link>
      </div>

      <div className="detailHeader" style={{ marginTop: 14 }}>
        <div>
          {listing.images.length ? (
            <div className="detailMedia">
              {listing.images.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} className="detailImg" src={src} alt={listing.title} />
              ))}
            </div>
          ) : (
            <p className="muted">No images uploaded.</p>
          )}

          <p className="muted">
            {listing.category} · {listing.location?.label || 'Unknown location'}
          </p>

          <p style={{ fontSize: 18, fontWeight: 700 }}>
            {listing.currency} {listing.price.toLocaleString()}
          </p>

          <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>{listing.description}</p>
        </div>

        <aside>
          <div className="card" style={{ padding: 12 }}>
            <ListingStatusActions id={listing.id} status={listing.status} />
            <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '14px 0' }} />

            {listing.sellerEmail ? (
              <a className="button" href={`mailto:${listing.sellerEmail}?subject=${encodeURIComponent(listing.title)}`}>
                Contact seller
              </a>
            ) : (
              <p className="muted">Seller email not provided.</p>
            )}

            <p className="muted" style={{ marginTop: 12, fontSize: 12 }}>
              Created {new Date(listing.createdAt).toLocaleString()}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
