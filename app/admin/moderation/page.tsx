import { AdminModerationClient } from '@/components/AdminModerationClient';

export default function AdminModerationPage() {
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <section className="card" style={{ padding: 16, display: 'grid', gap: 6 }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Listings moderation</h1>
        <p style={{ margin: 0, color: 'var(--muted)' }}>
          Approve / reject / delete listings. Every action is validated server-side and written to
          <code style={{ marginLeft: 6 }} className="kbd">
            admin_logs
          </code>
          .
        </p>
      </section>

      <AdminModerationClient />
    </div>
  );
}
