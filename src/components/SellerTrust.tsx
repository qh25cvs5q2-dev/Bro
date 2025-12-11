import type { Seller } from '@/lib/types';

import { getSellerRatingSummary } from '@/lib/db';

function stars(avg: number) {
  const rounded = Math.round(avg * 2) / 2;
  const full = Math.floor(rounded);
  const half = rounded - full >= 0.5;

  return (
    '★'.repeat(full) +
    (half ? '½' : '') +
    '☆'.repeat(Math.max(0, 5 - full - (half ? 1 : 0)))
  );
}

export async function SellerTrust({ seller }: { seller: Seller }) {
  const rating = await getSellerRatingSummary(seller.id);

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      {seller.verified ? (
        <span className="badge badgeOk">
          Verified ({seller.verified.level === 'id' ? 'ID' : 'phone'})
        </span>
      ) : (
        <span className="badge">Unverified</span>
      )}

      {rating.average !== null ? (
        <span className="badge">
          {stars(rating.average)} {rating.average.toFixed(1)} ({rating.count})
        </span>
      ) : (
        <span className="badge">No ratings</span>
      )}
    </div>
  );
}
