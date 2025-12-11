import Link from 'next/link';

import type { Listing } from '@/lib/types';

import { OptimizedImage } from './OptimizedImage';

export function ListingCard({
  listing,
  priorityImage
}: {
  listing: Listing;
  priorityImage?: boolean;
}) {
  return (
    <Link
      href={`/listings/${listing.id}`}
      className="card"
      style={{
        display: 'grid',
        gap: 12,
        padding: 12,
        height: '100%'
      }}
    >
      <OptimizedImage
        src={listing.imageUrl}
        alt={listing.title}
        aspectRatio={4 / 3}
        sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
        priority={priorityImage}
        quality={65}
      />
      <div style={{ display: 'grid', gap: 6 }}>
        <div style={{ fontWeight: 700, lineHeight: 1.2 }}>{listing.title}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ color: 'var(--muted)', fontSize: 13 }}>{listing.location}</div>
          <div style={{ fontWeight: 700 }}>{listing.priceCHF.toFixed(0)} CHF</div>
        </div>
      </div>
    </Link>
  );
}
