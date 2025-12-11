import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';

import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true
});

export const metadata: Metadata = {
  title: 'Bricabroc',
  description: 'Fast, clean marketplace with trust signals'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <header className="header">
          <div className="container headerInner">
            <Link href="/" className="brand" aria-label="Bricabroc home">
              Bricabroc
            </Link>
            <nav className="nav">
              <Link href="/" className="navLink">
                Browse
              </Link>
              <Link href="/messages/inbox" className="navLink">
                Inbox
              </Link>
              <Link href="/messages/outbox" className="navLink">
                Outbox
              </Link>
              <Link href="/admin/moderation" className="navLink">
                Admin
              </Link>
            </nav>
          </div>
        </header>
        <main className="container main">{children}</main>
        <footer className="footer">
          <div className="container footerInner">No ads. Just listings.</div>
        </footer>
      </body>
    </html>
  );
}
