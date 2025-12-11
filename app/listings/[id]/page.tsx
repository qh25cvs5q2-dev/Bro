import Link from 'next/link';
import { notFound } from 'next/navigation';

import { OptimizedImage } from '@/components/OptimizedImage';
import { ReportButton } from '@/components/ReportButton';
import { SellerTrust } from '@/components/SellerTrust';
import { assessListingAuthenticity } from '@/lib/authenticity';
import { getListingById, getSellerById } from '@/lib/db';

export default async function ListingPage({
  params
}: {
  params: { id: string };
}) {
  const listing = await getListingById(params.id);
  if (!listing) notFound();

  const seller = await getSellerById(listing.sellerId);
  if (!seller) notFound();

  const authenticity = assessListingAuthenticity(listing);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <section className="card" style={{ padding: 16, display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: 0 }}>{listing.title}</h1>
            <div style={{ marginTop: 8, color: 'var(--muted)' }}>{listing.location}</div>
          </div>
          <div style={{ display: 'grid', justifyItems: 'end', gap: 8 }}>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{listing.priceCHF.toFixed(0)} CHF</div>
            <ReportButton target={{ type: 'listing', id: listing.id }} />
          </div>
        </div>

        <OptimizedImage
          src={listing.imageUrl}
          alt={listing.title}
          aspectRatio={4 / 3}
          sizes="(max-width: 768px) 100vw, 720px"
          priority
        />

        <div style={{ display: 'grid', gap: 8, lineHeight: 1.5 }}>
          <div>{listing.description}</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className={`badge ${authenticity.status === 'ok' ? 'badgeOk' : 'badgeWarn'}`}>
              {authenticity.status === 'ok' ? 'Authenticity: likely genuine' : 'Authenticity: needs review'}
            </span>
            {authenticity.reasons.slice(0, 2).map((r) => (
              <span key={r} className="badge">
                {r}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="card" style={{ padding: 16, display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'grid', gap: 6 }}>
            <div style={{ fontWeight: 700 }}>Seller</div>
            <Link href={`/sellers/${seller.id}`} style={{ color: 'var(--brand)', width: 'fit-content' }}>
              {seller.displayName}
            </Link>
            <SellerTrust seller={seller} />
          </div>
          <ReportButton target={{ type: 'seller', id: seller.id }} />
        </div>
      </section>
    </div>
  );
}
