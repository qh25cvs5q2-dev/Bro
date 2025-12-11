export type ListingStatus = 'draft' | 'pending' | 'active';

export type ListingLocation = {
  label: string;
  lat?: number;
  lng?: number;
};

export type Listing = {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  currency: string;
  images: string[];
  location: ListingLocation;
  sellerEmail?: string;
  status: ListingStatus;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
};

export type ListingWithComputed = Listing & {
  distanceKm?: number;
  relevanceScore?: number;
};

export type ListingsResponse = {
  items: ListingWithComputed[];
  total: number;
  page: number;
  pageSize: number;
};

export type ApiErrorResponse = {
  error: string;
  message: string;
  fieldErrors?: Record<string, string>;
};
