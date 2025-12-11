import { notFound } from 'next/navigation';

import { ReportButton } from '@/components/ReportButton';
import { SellerTrust } from '@/components/SellerTrust';
import { getReviewsForSeller, getSellerById } from '@/lib/db';

export default async function SellerPage({
  params
}: {
  params: { id: string };
}) {
  const seller = await getSellerById(params.id);
  if (!seller) notFound();

  const reviews = await getReviewsForSeller(seller.id);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <section className="card" style={{ padding: 16, display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'grid', gap: 6 }}>
            <h1 style={{ margin: 0 }}>{seller.displayName}</h1>
            <SellerTrust seller={seller} />
          </div>
          <ReportButton target={{ type: 'seller', id: seller.id }} />
        </div>
      </section>

      <section className="card" style={{ padding: 16, display: 'grid', gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>Reviews</h2>
        {reviews.length === 0 ? (
          <div style={{ color: 'var(--muted)' }}>No reviews yet.</div>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
            {reviews.map((r) => (
              <li key={r.id} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                  <div style={{ color: 'var(--muted)' }}>{r.authorName}</div>
                  <div style={{ fontWeight: 700 }}>{r.rating}/5</div>
                </div>
                {r.comment ? <div style={{ marginTop: 8 }}>{r.comment}</div> : null}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
