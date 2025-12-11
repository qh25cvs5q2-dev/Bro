import './globals.css';

import Link from 'next/link';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Listings',
  description: 'Search and post listings',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="nav">
          <Link href="/" className="brand">
            Listings
          </Link>
          <nav className="navLinks">
            <Link href="/listings">Browse</Link>
            <Link href="/listings/new">Create</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
