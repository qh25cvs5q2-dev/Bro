export type SellerVerificationLevel = 'phone' | 'id';

export type Seller = {
  id: string;
  displayName: string;
  verified: {
    level: SellerVerificationLevel;
    verifiedAtISO: string;
  } | null;
};

export type Listing = {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  location: string;
  priceCHF: number;
  imageUrl: string;
  createdAtISO: string;
};

export type Review = {
  id: string;
  sellerId: string;
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string | null;
  createdAtISO: string;
};

export type ReportTargetType = 'listing' | 'seller';

export type Report = {
  id: string;
  targetType: ReportTargetType;
  targetId: string;
  reason: string;
  createdAtISO: string;
  userAgent?: string;
};
