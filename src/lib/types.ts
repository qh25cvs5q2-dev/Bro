export type SellerVerificationLevel = 'phone' | 'id';

export type UserRole = 'buyer' | 'seller' | 'admin';

export type User = {
  id: string;
  displayName: string;
  role: UserRole;
  verified: {
    level: SellerVerificationLevel;
    verifiedAtISO: string;
  } | null;
};

export type Seller = User;

export type ListingStatus = 'PENDING' | 'ACTIVE' | 'REJECTED' | 'DELETED';

export type Listing = {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  location: string;
  priceCHF: number;
  imageUrl: string;
  createdAtISO: string;
  status: ListingStatus;
  moderationReason: string | null;
  moderatedAtISO: string | null;
  moderatedByUserId: string | null;
  deletedAtISO: string | null;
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

export type MessageStatus = 'UNREAD' | 'READ';

export type Message = {
  id: string;
  listingId: string;
  senderId: string;
  recipientId: string;
  content: string;
  status: MessageStatus;
  createdAtISO: string;
  readAtISO: string | null;
};

export type AdminLogAction = 'APPROVE_LISTING' | 'REJECT_LISTING' | 'DELETE_LISTING';

export type AdminLog = {
  id: string;
  action: AdminLogAction;
  targetType: 'listing';
  targetId: string;
  reason: string | null;
  fromStatus: ListingStatus | null;
  toStatus: ListingStatus | null;
  createdAtISO: string;
  adminId: string;
};
