import type { Listing, Report, Review, Seller } from './types';

import { createId } from './id';

const sellers: Seller[] = [
  {
    id: 'seller_anna',
    displayName: 'Anna K.',
    verified: {
      level: 'id',
      verifiedAtISO: new Date('2025-01-01').toISOString()
    }
  },
  {
    id: 'seller_luca',
    displayName: 'Luca M.',
    verified: {
      level: 'phone',
      verifiedAtISO: new Date('2025-02-18').toISOString()
    }
  },
  {
    id: 'seller_guest',
    displayName: 'New seller',
    verified: null
  }
];

const listings: Listing[] = [
  {
    id: 'listing_bike',
    sellerId: 'seller_anna',
    title: 'City bike, well maintained',
    description:
      'Reliable city bike with lights and a fresh chain. Pickup in Zürich. Clean listing, no surprises.',
    location: 'Zürich',
    priceCHF: 180,
    imageUrl: 'https://images.unsplash.com/photo-1525104698733-6a747c4c4f55?auto=format&fit=crop&w=1200&q=60',
    createdAtISO: new Date('2025-11-01').toISOString()
  },
  {
    id: 'listing_chair',
    sellerId: 'seller_luca',
    title: 'Vintage wooden chair',
    description: 'Solid wood, minor wear. Great for a desk or dining table.',
    location: 'Basel',
    priceCHF: 45,
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=60',
    createdAtISO: new Date('2025-11-05').toISOString()
  },
  {
    id: 'listing_camera',
    sellerId: 'seller_guest',
    title: 'Used camera - works',
    description:
      'Selling a used camera. Price reflects condition. Please message in-app only.',
    location: 'Bern',
    priceCHF: 90,
    imageUrl: 'https://picsum.photos/id/250/1200/900',
    createdAtISO: new Date('2025-11-08').toISOString()
  }
];

const reviews: Review[] = [
  {
    id: 'review_1',
    sellerId: 'seller_anna',
    authorName: 'Maya',
    rating: 5,
    comment: 'Quick, friendly pickup. Exactly as described.',
    createdAtISO: new Date('2025-11-10').toISOString()
  },
  {
    id: 'review_2',
    sellerId: 'seller_luca',
    authorName: 'Noah',
    rating: 4,
    comment: 'Good communication. Item matched photos.',
    createdAtISO: new Date('2025-11-09').toISOString()
  }
];

const reports: Report[] = [];

export async function getAllListings(): Promise<Listing[]> {
  return listings
    .slice()
    .sort((a, b) => b.createdAtISO.localeCompare(a.createdAtISO));
}

export async function getListingById(id: string): Promise<Listing | null> {
  return listings.find((l) => l.id === id) ?? null;
}

export async function getSellerById(id: string): Promise<Seller | null> {
  return sellers.find((s) => s.id === id) ?? null;
}

export async function getReviewsForSeller(sellerId: string): Promise<Review[]> {
  return reviews
    .filter((r) => r.sellerId === sellerId)
    .slice()
    .sort((a, b) => b.createdAtISO.localeCompare(a.createdAtISO));
}

export async function getSellerRatingSummary(sellerId: string): Promise<{
  average: number | null;
  count: number;
}> {
  const r = reviews.filter((rv) => rv.sellerId === sellerId);
  if (r.length === 0) return { average: null, count: 0 };
  const sum = r.reduce((acc, cur) => acc + cur.rating, 0);
  return { average: sum / r.length, count: r.length };
}

export async function addReview(input: Omit<Review, 'id' | 'createdAtISO'>) {
  const review: Review = {
    id: createId('review'),
    createdAtISO: new Date().toISOString(),
    ...input
  };
  reviews.push(review);
  return review;
}

export async function addListing(input: Omit<Listing, 'id' | 'createdAtISO'>) {
  const listing: Listing = {
    id: createId('listing'),
    createdAtISO: new Date().toISOString(),
    ...input
  };
  listings.push(listing);
  return listing;
}

export async function addReport(input: Omit<Report, 'id' | 'createdAtISO'>) {
  const report: Report = {
    id: createId('report'),
    createdAtISO: new Date().toISOString(),
    ...input
  };
  reports.push(report);
  return report;
}

export async function getReports(): Promise<Report[]> {
  return reports.slice().sort((a, b) => b.createdAtISO.localeCompare(a.createdAtISO));
}
