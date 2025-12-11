import Link from 'next/link';
import { notFound } from 'next/navigation';

import { MessageComposer } from '@/components/MessageComposer';
import {
  getConversationMessages,
  getDisplayNameForUserId,
  getListingById
} from '@/lib/db';

export default async function MessageThreadPage({
  searchParams
}: {
  searchParams: { userId?: string; listingId?: string; with?: string };
}) {
  const userId = searchParams.userId ?? '';
  const listingId = searchParams.listingId ?? '';
  const withUserId = searchParams.with ?? '';

  if (!userId || !listingId || !withUserId) {
    return (
      <section className="card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>Missing parameters</div>
        <div style={{ color: 'var(--muted)' }}>
          Expected <code className="kbd">userId</code>, <code className="kbd">listingId</code> and{' '}
          <code className="kbd">with</code>.
        </div>
      </section>
    );
  }

  const [listing, messages, userName, withName] = await Promise.all([
    getListingById(listingId),
    getConversationMessages({ userId, listingId, withUserId, markRead: true }),
    getDisplayNameForUserId(userId),
    getDisplayNameForUserId(withUserId)
  ]);

  if (!listing) notFound();

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <section className="card" style={{ padding: 16, display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>
              <Link href={`/messages/inbox?userId=${encodeURIComponent(userId)}`}>Inbox</Link> ·{' '}
              <Link href={`/messages/outbox?userId=${encodeURIComponent(userId)}`}>Outbox</Link>
            </div>
            <h1 style={{ margin: '6px 0 0', fontSize: 22 }}>Conversation</h1>
            <div style={{ color: 'var(--muted)' }}>
              {userName} ↔ {withName}
            </div>
          </div>
          <div style={{ display: 'grid', justifyItems: 'end', gap: 6 }}>
            <div style={{ fontWeight: 700 }}>{listing.title}</div>
            <Link className="button" href={`/listings/${listing.id}`}>
              View listing
            </Link>
          </div>
        </div>
      </section>

      <section className="card" style={{ padding: 16, display: 'grid', gap: 12 }}>
        <div style={{ display: 'grid', gap: 10 }}>
          {messages.length === 0 ? (
            <div style={{ color: 'var(--muted)' }}>No messages yet.</div>
          ) : (
            messages.map((m) => {
              const isMine = m.senderId === userId;
              return (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    justifyContent: isMine ? 'flex-end' : 'flex-start'
                  }}
                >
                  <div
                    style={{
                      maxWidth: 720,
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      padding: 10,
                      background: isMine ? 'rgba(110, 231, 255, 0.08)' : 'rgba(255,255,255,0.03)'
                    }}
                  >
                    <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.45 }}>{m.content}</div>
                    <div style={{ marginTop: 6, fontSize: 12, color: 'var(--muted)' }}>
                      {new Date(m.createdAtISO).toLocaleString()}
                      {!isMine && m.status === 'UNREAD' ? ' · unread' : ''}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
          <MessageComposer listingId={listing.id} senderId={userId} recipientId={withUserId} />
        </div>
      </section>
    </div>
  );
}
