import type { Metadata } from 'next';
import './globals.css';
import { OrganizationStructuredData, WebSiteStructuredData, LocalBusinessStructuredData } from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Bricabroc - Simple, Modern, Local | Meilleur site annonces lémanique',
  description: 'La plateforme d\'annonces moderne et locale pour la région lémanique. Alternative simple et rapide à Ricardo et Anibis. Zéro spam, performance garantie.',
  keywords: [
    'meilleur site annonces lémanique',
    'alternative anibis ricardo',
    'plateforme annonces suisse',
    'petites annonces suisse romande',
    'marketplace local suisse',
    'vente locale genève lausanne',
    'bricabroc'
  ],
  openGraph: {
    title: 'Bricabroc - Simple, Modern, Local',
    description: 'La plateforme d\'annonces moderne et locale pour la région lémanique',
    type: 'website',
    locale: 'fr_CH',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bricabroc - Simple, Modern, Local',
    description: 'La plateforme d\'annonces moderne et locale pour la région lémanique',
  },
  alternates: {
    canonical: 'https://bricabroc.ch',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr-CH">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <OrganizationStructuredData />
        <WebSiteStructuredData />
        <LocalBusinessStructuredData />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
