import Link from 'next/link';

export default function NotFound() {
  return (
    <div>
      <h1 className="pageTitle">Not found</h1>
      <p className="muted">This page doesn’t exist.</p>
      <Link className="buttonSecondary" href="/">
        Go home
      </Link>
    </div>
  );
}
