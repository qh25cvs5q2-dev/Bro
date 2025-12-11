'use client';

import { useState, useTransition } from 'react';

import type { ReportTargetType } from '@/lib/types';

export function ReportButton({
  target
}: {
  target: { type: ReportTargetType; id: string };
}) {
  const [submitted, setSubmitted] = useState(false);
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      className="button"
      disabled={submitted || isPending}
      onClick={() => {
        const reason = window.prompt('Report reason (spam, scam, counterfeit, etc.):');
        if (!reason) return;

        startTransition(() => {
          void fetch('/api/reports', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              targetType: target.type,
              targetId: target.id,
              reason
            })
          }).then(() => setSubmitted(true));
        });
      }}
    >
      {submitted ? 'Reported' : isPending ? 'Reporting…' : 'Report'}
    </button>
  );
}
