import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="card" style={{ padding: 16 }}>
      <h1 style={{ marginTop: 0 }}>Not found</h1>
      <p style={{ color: 'var(--muted)' }}>This page does not exist.</p>
      <Link href="/" className="button" style={{ display: 'inline-block' }}>
        Go home
      </Link>
    </div>
  );
}
