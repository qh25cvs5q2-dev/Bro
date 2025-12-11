import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Bricabroc",
  description: "Bricabroc – curated curiosities, one find at a time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
