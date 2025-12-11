import Link from 'next/link';
import type { ListingWithComputed } from '../lib/types';

export function ListingCard({ listing }: { listing: ListingWithComputed }) {
  return (
    <article className="card">
      <Link href={`/listings/${listing.id}`} className="cardLink">
        <div className="cardMedia">
          {listing.images?.[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="cardImg" src={listing.images[0]} alt={listing.title} />
          ) : (
            <div className="cardImgPlaceholder" />
          )}
        </div>
        <div className="cardBody">
          <h3 className="cardTitle">{listing.title}</h3>
          <p className="cardMeta">
            {listing.category} · {listing.location?.label || 'Unknown location'}
            {typeof listing.distanceKm === 'number' ? ` · ${listing.distanceKm.toFixed(1)} km` : ''}
          </p>
          <p className="cardPrice">
            {listing.currency} {listing.price.toLocaleString()}
          </p>
        </div>
      </Link>
    </article>
  );
}
