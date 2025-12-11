import Link from 'next/link';

import { getDisplayNameForUserId, getMessageThreads } from '@/lib/db';

export default async function OutboxPage({
  searchParams
}: {
  searchParams: { userId?: string };
}) {
  const userId = searchParams.userId ?? 'buyer_maya';

  let threads = [] as Awaited<ReturnType<typeof getMessageThreads>>;
  let error: string | null = null;

  try {
    threads = await getMessageThreads({ userId, box: 'outbox' });
  } catch (err) {
    error = err instanceof Error ? err.message : 'Failed to load outbox';
  }

  const userName = await getDisplayNameForUserId(userId);

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <section className="card" style={{ padding: 16, display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22 }}>Outbox</h1>
            <div style={{ color: 'var(--muted)' }}>
              Viewing as <span className="badge">{userName}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link className="button" href={`/messages/inbox?userId=${encodeURIComponent(userId)}`}>
              Inbox
            </Link>
          </div>
        </div>

        <div style={{ color: 'var(--muted)', fontSize: 13 }}>
          Demo switcher: <Link href="/messages/outbox?userId=buyer_maya">Maya</Link> ·{' '}
          <Link href="/messages/outbox?userId=seller_anna">Anna</Link> ·{' '}
          <Link href="/messages/outbox?userId=seller_luca">Luca</Link>
        </div>

        {error ? <div style={{ color: 'var(--danger)' }}>{error}</div> : null}
      </section>

      <section className="card" style={{ padding: 16 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          {threads.length === 0 ? (
            <div style={{ color: 'var(--muted)' }}>No sent messages yet.</div>
          ) : (
            threads.map((t) => (
              <Link
                key={`${t.listingId}:${t.otherUserId}`}
                className="card"
                href={
                  `/messages/thread?userId=${encodeURIComponent(userId)}&listingId=${encodeURIComponent(
                    t.listingId
                  )}&with=${encodeURIComponent(t.otherUserId)}`
                }
                style={{ padding: 14, display: 'grid', gap: 6 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                  <div style={{ fontWeight: 700 }}>{t.listing.title}</div>
                  <span className="badge">Sent</span>
                </div>
                <div style={{ color: 'var(--muted)', fontSize: 13 }}>
                  To {t.otherUserDisplayName} · {new Date(t.lastMessage.createdAtISO).toLocaleString()}
                </div>
                <div style={{ lineHeight: 1.4 }}>{t.lastMessage.content.slice(0, 140)}</div>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
