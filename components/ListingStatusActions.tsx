'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { ListingStatus } from '../lib/types';

export function ListingStatusActions({ id, status }: { id: string; status: ListingStatus }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nextLabel = status === 'draft' ? 'Submit for review' : status === 'pending' ? 'Publish' : null;

  const advance = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/listings/${id}/publish`, { method: 'POST' });
      if (!res.ok) {
        const data = (await res.json()) as { message?: string };
        setError(data.message ?? 'Failed');
        return;
      }
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  const remove = async () => {
    if (!confirm('Delete this listing?')) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/listings/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = (await res.json()) as { message?: string };
        setError(data.message ?? 'Failed');
        return;
      }
      router.push('/listings');
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="statusActions">
      <div className="statusRow">
        <span className={`badge badge_${status}`}>{status}</span>
        {nextLabel ? (
          <button className="button" onClick={advance} disabled={loading}>
            {loading ? 'Working…' : nextLabel}
          </button>
        ) : null}
        <button className="buttonSecondary" onClick={remove} disabled={loading}>
          Delete
        </button>
      </div>
      {error ? <p className="formError">{error}</p> : null}
    </div>
  );
}
