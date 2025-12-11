import type {
  AdminLog,
  Listing,
  ListingStatus,
  Message,
  Report,
  Review,
  Seller,
  User
} from './types';

import { createId } from './id';

const users: User[] = [
  {
    id: 'seller_anna',
    displayName: 'Anna K.',
    role: 'seller',
    verified: {
      level: 'id',
      verifiedAtISO: new Date('2025-01-01').toISOString()
    }
  },
  {
    id: 'seller_luca',
    displayName: 'Luca M.',
    role: 'seller',
    verified: {
      level: 'phone',
      verifiedAtISO: new Date('2025-02-18').toISOString()
    }
  },
  {
    id: 'seller_guest',
    displayName: 'New seller',
    role: 'seller',
    verified: null
  },
  {
    id: 'buyer_maya',
    displayName: 'Maya',
    role: 'buyer',
    verified: null
  },
  {
    id: 'admin',
    displayName: 'Admin',
    role: 'admin',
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
    imageUrl:
      'https://images.unsplash.com/photo-1525104698733-6a747c4c4f55?auto=format&fit=crop&w=1200&q=60',
    createdAtISO: new Date('2025-11-01').toISOString(),
    status: 'ACTIVE',
    moderationReason: null,
    moderatedAtISO: null,
    moderatedByUserId: null,
    deletedAtISO: null
  },
  {
    id: 'listing_chair',
    sellerId: 'seller_luca',
    title: 'Vintage wooden chair',
    description: 'Solid wood, minor wear. Great for a desk or dining table.',
    location: 'Basel',
    priceCHF: 45,
    imageUrl:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=60',
    createdAtISO: new Date('2025-11-05').toISOString(),
    status: 'ACTIVE',
    moderationReason: null,
    moderatedAtISO: null,
    moderatedByUserId: null,
    deletedAtISO: null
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
    createdAtISO: new Date('2025-11-08').toISOString(),
    status: 'ACTIVE',
    moderationReason: null,
    moderatedAtISO: null,
    moderatedByUserId: null,
    deletedAtISO: null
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

const messages: Message[] = [
  {
    id: 'msg_1',
    listingId: 'listing_bike',
    senderId: 'buyer_maya',
    recipientId: 'seller_anna',
    content: 'Hi! Is the bike still available? I can pick up this weekend.',
    status: 'READ',
    createdAtISO: new Date('2025-11-12T12:00:00.000Z').toISOString(),
    readAtISO: new Date('2025-11-12T12:05:00.000Z').toISOString()
  },
  {
    id: 'msg_2',
    listingId: 'listing_bike',
    senderId: 'seller_anna',
    recipientId: 'buyer_maya',
    content: 'Yes! Saturday works. What time would you like to come by?',
    status: 'UNREAD',
    createdAtISO: new Date('2025-11-12T12:10:00.000Z').toISOString(),
    readAtISO: null
  }
];

const adminLogs: AdminLog[] = [];

export async function getUserById(id: string): Promise<User | null> {
  return users.find((u) => u.id === id) ?? null;
}

export async function getSellerById(id: string): Promise<Seller | null> {
  const u = users.find((user) => user.id === id && user.role === 'seller');
  return u ?? null;
}

export async function getDisplayNameForUserId(id: string): Promise<string> {
  return (await getUserById(id))?.displayName ?? id;
}

type GetListingsOptions = {
  statuses?: ListingStatus | ListingStatus[];
  includeDeleted?: boolean;
};

function normalizeStatuses(
  statuses: GetListingsOptions['statuses']
): ListingStatus[] | null {
  if (!statuses) return null;
  return Array.isArray(statuses) ? statuses : [statuses];
}

export async function getAllListings(options: GetListingsOptions = {}): Promise<Listing[]> {
  const includeDeleted = options.includeDeleted ?? false;
  const normalizedStatuses = normalizeStatuses(options.statuses);

  return listings
    .filter((l) => {
      if (!includeDeleted && l.deletedAtISO) return false;
      if (normalizedStatuses) return normalizedStatuses.includes(l.status);
      return l.status === 'ACTIVE';
    })
    .slice()
    .sort((a, b) => b.createdAtISO.localeCompare(a.createdAtISO));
}

export async function getListingById(
  id: string,
  options: { includeDeleted?: boolean } = {}
): Promise<Listing | null> {
  const listing = listings.find((l) => l.id === id) ?? null;
  if (!listing) return null;
  if (!options.includeDeleted && listing.deletedAtISO) return null;
  return listing;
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

type CreateListingInput = Omit<
  Listing,
  | 'id'
  | 'createdAtISO'
  | 'status'
  | 'moderationReason'
  | 'moderatedAtISO'
  | 'moderatedByUserId'
  | 'deletedAtISO'
> & {
  status?: ListingStatus;
};

export async function addListing(input: CreateListingInput) {
  const { status, ...rest } = input;

  const listing: Listing = {
    id: createId('listing'),
    createdAtISO: new Date().toISOString(),
    status: status ?? 'PENDING',
    moderationReason: null,
    moderatedAtISO: null,
    moderatedByUserId: null,
    deletedAtISO: null,
    ...rest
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

export type MessageThread = {
  listingId: string;
  listing: Listing;
  otherUserId: string;
  otherUserDisplayName: string;
  lastMessage: Message;
  unreadCount: number;
};

export async function sendMessage(input: {
  listingId: string;
  senderId: string;
  recipientId: string;
  content: string;
}): Promise<Message> {
  const listing = await getListingById(input.listingId);
  if (!listing) {
    throw new Error('Listing not found');
  }

  const sender = await getUserById(input.senderId);
  if (!sender) throw new Error('Unknown senderId');

  const recipient = await getUserById(input.recipientId);
  if (!recipient) throw new Error('Unknown recipientId');

  if (input.senderId === input.recipientId) {
    throw new Error('Sender and recipient must differ');
  }

  if (listing.sellerId !== input.senderId && listing.sellerId !== input.recipientId) {
    throw new Error('Messages must be tied to the listing seller');
  }

  if (listing.status !== 'ACTIVE' && sender.id !== listing.sellerId && sender.role !== 'admin') {
    throw new Error('Listing is not active');
  }

  const content = input.content.trim();
  if (!content) throw new Error('Message content is required');

  const message: Message = {
    id: createId('msg'),
    listingId: input.listingId,
    senderId: input.senderId,
    recipientId: input.recipientId,
    content: content.slice(0, 2000),
    status: 'UNREAD',
    createdAtISO: new Date().toISOString(),
    readAtISO: null
  };

  messages.push(message);
  return message;
}

export async function getMessageThreads(input: {
  userId: string;
  box: 'inbox' | 'outbox';
}): Promise<MessageThread[]> {
  const user = await getUserById(input.userId);
  if (!user) throw new Error('Unknown userId');

  type InternalThread = MessageThread & {
    hasInbox: boolean;
    hasOutbox: boolean;
  };

  const threadMap = new Map<string, InternalThread>();

  for (const m of messages) {
    if (m.senderId !== input.userId && m.recipientId !== input.userId) continue;

    const otherUserId = m.senderId === input.userId ? m.recipientId : m.senderId;
    const listing = await getListingById(m.listingId);
    if (!listing) continue;

    const key = `${m.listingId}:${otherUserId}`;
    const existing = threadMap.get(key);

    const next: InternalThread = {
      listingId: m.listingId,
      listing,
      otherUserId,
      otherUserDisplayName:
        existing?.otherUserDisplayName ?? (await getDisplayNameForUserId(otherUserId)),
      lastMessage:
        !existing || existing.lastMessage.createdAtISO < m.createdAtISO ? m : existing.lastMessage,
      unreadCount:
        (existing?.unreadCount ?? 0) +
        (m.recipientId === input.userId && m.status === 'UNREAD' ? 1 : 0),
      hasInbox: (existing?.hasInbox ?? false) || m.recipientId === input.userId,
      hasOutbox: (existing?.hasOutbox ?? false) || m.senderId === input.userId
    };

    threadMap.set(key, next);
  }

  const filtered = Array.from(threadMap.values()).filter((t) =>
    input.box === 'inbox' ? t.hasInbox : t.hasOutbox
  );

  return filtered
    .map(({ hasInbox: _hasInbox, hasOutbox: _hasOutbox, ...thread }) => thread)
    .sort((a, b) => b.lastMessage.createdAtISO.localeCompare(a.lastMessage.createdAtISO));
}

export async function getConversationMessages(input: {
  userId: string;
  listingId: string;
  withUserId: string;
  markRead?: boolean;
}): Promise<Message[]> {
  const user = await getUserById(input.userId);
  if (!user) throw new Error('Unknown userId');

  const thread = messages
    .filter(
      (m) =>
        m.listingId === input.listingId &&
        ((m.senderId === input.userId && m.recipientId === input.withUserId) ||
          (m.senderId === input.withUserId && m.recipientId === input.userId))
    )
    .sort((a, b) => a.createdAtISO.localeCompare(b.createdAtISO));

  if (input.markRead ?? true) {
    for (const m of thread) {
      if (m.recipientId === input.userId && m.status === 'UNREAD') {
        m.status = 'READ';
        m.readAtISO = new Date().toISOString();
      }
    }
  }

  return thread;
}

export async function addAdminLog(input: Omit<AdminLog, 'id' | 'createdAtISO'>) {
  const log: AdminLog = {
    id: createId('adminlog'),
    createdAtISO: new Date().toISOString(),
    ...input
  };
  adminLogs.push(log);
  return log;
}

export async function getAdminLogs(): Promise<AdminLog[]> {
  return adminLogs.slice().sort((a, b) => b.createdAtISO.localeCompare(a.createdAtISO));
}

export type ModerateListingAction = 'approve' | 'reject' | 'delete';

function assertAdmin(adminId: string) {
  const admin = users.find((u) => u.id === adminId) ?? null;
  if (!admin || admin.role !== 'admin') {
    throw new Error('Admin privileges required');
  }
  return admin;
}

function emitModerationEmail(event: {
  kind: 'approved' | 'rejected';
  listing: Listing;
  seller: Seller;
  reason: string | null;
}) {
  // eslint-disable-next-line no-console
  console.log('[email stub]', {
    toUserId: event.seller.id,
    kind: event.kind,
    listingId: event.listing.id,
    title: event.listing.title,
    reason: event.reason
  });
}

export async function moderateListing(input: {
  listingId: string;
  action: ModerateListingAction;
  reason?: string;
  adminId: string;
}): Promise<Listing> {
  const admin = assertAdmin(input.adminId);

  const listing = listings.find((l) => l.id === input.listingId) ?? null;
  if (!listing || listing.deletedAtISO) {
    throw new Error('Listing not found');
  }

  const fromStatus = listing.status;
  const nowISO = new Date().toISOString();

  if (input.action === 'approve' && listing.status === 'ACTIVE') {
    throw new Error('Listing is already approved');
  }

  if (input.action === 'reject' && listing.status === 'REJECTED') {
    throw new Error('Listing is already rejected');
  }

  if (input.action === 'delete' && listing.status === 'DELETED') {
    throw new Error('Listing is already deleted');
  }

  if (input.action === 'approve') {
    listing.status = 'ACTIVE';
    listing.moderationReason = null;
    listing.moderatedAtISO = nowISO;
    listing.moderatedByUserId = admin.id;

    const seller = await getSellerById(listing.sellerId);
    if (seller) {
      emitModerationEmail({ kind: 'approved', listing, seller, reason: null });
    }

    await addAdminLog({
      action: 'APPROVE_LISTING',
      targetType: 'listing',
      targetId: listing.id,
      reason: null,
      fromStatus,
      toStatus: listing.status,
      adminId: admin.id
    });

    return listing;
  }

  if (input.action === 'reject') {
    const reason = (input.reason ?? '').trim();
    if (!reason) {
      throw new Error('Rejection reason is required');
    }

    listing.status = 'REJECTED';
    listing.moderationReason = reason.slice(0, 500);
    listing.moderatedAtISO = nowISO;
    listing.moderatedByUserId = admin.id;

    const seller = await getSellerById(listing.sellerId);
    if (seller) {
      emitModerationEmail({ kind: 'rejected', listing, seller, reason });
    }

    await addAdminLog({
      action: 'REJECT_LISTING',
      targetType: 'listing',
      targetId: listing.id,
      reason,
      fromStatus,
      toStatus: listing.status,
      adminId: admin.id
    });

    return listing;
  }

  listing.status = 'DELETED';
  listing.deletedAtISO = nowISO;
  listing.moderatedAtISO = nowISO;
  listing.moderatedByUserId = admin.id;

  await addAdminLog({
    action: 'DELETE_LISTING',
    targetType: 'listing',
    targetId: listing.id,
    reason: (input.reason ?? '').trim() || null,
    fromStatus,
    toStatus: listing.status,
    adminId: admin.id
  });

  return listing;
}
