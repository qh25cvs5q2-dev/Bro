import Link from 'next/link';
import { notFound } from 'next/navigation';

import { OptimizedImage } from '@/components/OptimizedImage';
import { ReportButton } from '@/components/ReportButton';
import { SellerTrust } from '@/components/SellerTrust';
import { assessListingAuthenticity } from '@/lib/authenticity';
import { getListingById, getSellerById } from '@/lib/db';

export default async function ListingPage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams: { userId?: string };
}) {
  const listing = await getListingById(params.id);
  if (!listing) notFound();

  const seller = await getSellerById(listing.sellerId);
  if (!seller) notFound();

  const viewerUserId = searchParams.userId ?? 'buyer_maya';
  const authenticity = assessListingAuthenticity(listing);

  const canMessageSeller = listing.status === 'ACTIVE' && viewerUserId !== seller.id;

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {listing.status !== 'ACTIVE' ? (
        <section className="card" style={{ padding: 16, display: 'grid', gap: 8 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className={`badge ${listing.status === 'REJECTED' ? 'badgeWarn' : ''}`}>
              Moderation: {listing.status}
            </span>
            <span className="badge">Visible publicly: no</span>
          </div>
          {listing.status === 'PENDING' ? (
            <div style={{ color: 'var(--muted)', lineHeight: 1.5 }}>
              This listing is awaiting moderation. It won&apos;t appear in browse/search until an admin approves it.
            </div>
          ) : listing.status === 'REJECTED' ? (
            <div style={{ color: 'var(--muted)', lineHeight: 1.5 }}>
              This listing was rejected by an admin.
              {listing.moderationReason ? (
                <>
                  {' '}
                  Reason: <span style={{ color: 'var(--text)' }}>{listing.moderationReason}</span>
                </>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : null}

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
              {authenticity.status === 'ok'
                ? 'Authenticity: likely genuine'
                : 'Authenticity: needs review'}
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
          <div style={{ display: 'grid', gap: 8, justifyItems: 'end' }}>
            {canMessageSeller ? (
              <Link
                className="button"
                href={`/messages/thread?userId=${encodeURIComponent(
                  viewerUserId
                )}&listingId=${encodeURIComponent(listing.id)}&with=${encodeURIComponent(seller.id)}`}
              >
                Message seller
              </Link>
            ) : null}
            <ReportButton target={{ type: 'seller', id: seller.id }} />
          </div>
        </div>
      </section>
    </div>
  );
}
