'use client';

import { useEffect, useMemo, useState } from 'react';

import type { AdminLog, Listing } from '@/lib/types';

type StatusFilter = 'ALL' | 'PENDING' | 'ACTIVE' | 'REJECTED' | 'DELETED';

type ApiOk<T> = { ok: true } & T;

type ApiErr = { error: string };

async function fetchJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, init);
  const json = (await res.json()) as T;
  if (!res.ok) {
    throw new Error((json as ApiErr).error ?? 'Request failed');
  }
  return json;
}

export function AdminModerationClient() {
  const [adminId, setAdminId] = useState('admin');
  const [status, setStatus] = useState<StatusFilter>('PENDING');
  const [listings, setListings] = useState<Listing[]>([]);
  const [logs, setLogs] = useState<AdminLog[]>([]);
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const headers = useMemo(
    () => ({ 'Content-Type': 'application/json', 'x-user-id': adminId }),
    [adminId]
  );

  async function load() {
    setLoading(true);
    setError(null);

    try {
      const [{ listings: nextListings }, { logs: nextLogs }] = await Promise.all([
        fetchJson<ApiOk<{ listings: Listing[] }>>(`/api/admin/listings?status=${status}`, {
          headers
        }),
        fetchJson<ApiOk<{ logs: AdminLog[] }>>('/api/admin/logs', { headers })
      ]);

      setListings(nextListings);
      setLogs(nextLogs);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminId, status]);

  async function moderate(listingId: string, action: 'approve' | 'reject' | 'delete') {
    setLoading(true);
    setError(null);

    try {
      await fetchJson<ApiOk<{ listing: Listing }>>(`/api/admin/listings/${listingId}/moderate`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ action, reason: reasons[listingId] ?? '' })
      });

      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to moderate');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <section className="card" style={{ padding: 16, display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ fontWeight: 700 }}>Admin dashboard</div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <label style={{ display: 'grid', gap: 4, fontSize: 12, color: 'var(--muted)' }}>
              Admin user id
              <input
                className="input"
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="admin"
              />
            </label>
            <label style={{ display: 'grid', gap: 4, fontSize: 12, color: 'var(--muted)' }}>
              Status
              <select
                className="input"
                value={status}
                onChange={(e) => setStatus(e.target.value as StatusFilter)}
              >
                <option value="PENDING">Pending</option>
                <option value="ACTIVE">Active</option>
                <option value="REJECTED">Rejected</option>
                <option value="DELETED">Deleted</option>
                <option value="ALL">All</option>
              </select>
            </label>
          </div>
        </div>

        {error ? <div style={{ color: 'var(--danger)' }}>{error}</div> : null}
        {loading ? <div style={{ color: 'var(--muted)' }}>Loading…</div> : null}
      </section>

      <section className="card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 10 }}>Listings</div>
        <div style={{ display: 'grid', gap: 10 }}>
          {listings.length === 0 ? (
            <div style={{ color: 'var(--muted)' }}>No listings for this filter.</div>
          ) : (
            listings.map((l) => (
              <div
                key={l.id}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  padding: 12,
                  display: 'grid',
                  gap: 10
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                  <div style={{ display: 'grid', gap: 4 }}>
                    <div style={{ fontWeight: 700 }}>{l.title}</div>
                    <div style={{ color: 'var(--muted)', fontSize: 13 }}>
                      {l.id} · seller {l.sellerId}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span className={`badge ${l.status === 'ACTIVE' ? 'badgeOk' : l.status === 'REJECTED' ? 'badgeWarn' : ''}`}>
                      {l.status}
                    </span>
                    <button
                      className="button"
                      disabled={loading || l.status === 'ACTIVE' || l.status === 'DELETED'}
                      onClick={() => void moderate(l.id, 'approve')}
                    >
                      Approve
                    </button>
                    <button
                      className="button"
                      disabled={loading || l.status === 'REJECTED' || l.status === 'DELETED'}
                      onClick={() => void moderate(l.id, 'reject')}
                    >
                      Reject
                    </button>
                    <button
                      className="button"
                      disabled={loading || l.status === 'DELETED'}
                      onClick={() => void moderate(l.id, 'delete')}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: 6 }}>
                  <input
                    className="input"
                    value={reasons[l.id] ?? ''}
                    onChange={(e) => setReasons((prev) => ({ ...prev, [l.id]: e.target.value }))}
                    placeholder={
                      l.status === 'REJECTED'
                        ? l.moderationReason ?? 'Rejection reason'
                        : 'Reason (required for reject)'
                    }
                  />
                  {l.moderationReason ? (
                    <div style={{ color: 'var(--muted)', fontSize: 13 }}>
                      Current reason: {l.moderationReason}
                    </div>
                  ) : null}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="card" style={{ padding: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 10 }}>Audit trail (admin_logs)</div>
        <div style={{ display: 'grid', gap: 8 }}>
          {logs.length === 0 ? (
            <div style={{ color: 'var(--muted)' }}>No actions logged yet.</div>
          ) : (
            logs.slice(0, 40).map((log) => (
              <div
                key={log.id}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  padding: 12,
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 10,
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'grid', gap: 4 }}>
                  <div style={{ fontWeight: 700 }}>{log.action}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 13 }}>
                    {log.targetType} {log.targetId} · {log.fromStatus} → {log.toStatus}
                  </div>
                  {log.reason ? (
                    <div style={{ color: 'var(--muted)', fontSize: 13 }}>Reason: {log.reason}</div>
                  ) : null}
                </div>
                <div style={{ color: 'var(--muted)', fontSize: 13, textAlign: 'right' }}>
                  {new Date(log.createdAtISO).toLocaleString()} · {log.adminId}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
