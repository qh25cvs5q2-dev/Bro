# Lémanique Database Schema

## Entity Relationship Diagram (ERD)

```
┌─────────────────────────────────────────────────────────────────┐
│                         USERS                                   │
├─────────────────────────────────────────────────────────────────┤
│ ┌─ id (PK)                                                       │
│ ├─ email (UNIQUE)                                               │
│ ├─ username (UNIQUE)                                            │
│ ├─ passwordHash                                                 │
│ ├─ firstName, lastName                                          │
│ ├─ phone, avatar, bio                                           │
│ ├─ role (ENUM: ADMIN, SELLER, BUYER, MODERATOR)               │
│ ├─ isActive, isVerified, isBanned                              │
│ ├─ sellerRating, sellerReviewCount                             │
│ ├─ buyerRating, buyerReviewCount                               │
│ ├─ createdAt, updatedAt, deletedAt (SOFT DELETE)              │
│ └─ Indexes: email, username, isActive, isBanned, createdAt   │
└─────────────────────────────────────────────────────────────────┘
         ▲                    ▲                    ▲
         │ seller            │ admin             │ sender/recipient
         │                   │                   │
         │ 1:N               │ 1:N               │ 1:N
         │                   │                   │
┌────────┴──────────┐  ┌─────┴──────────┐  ┌────┴────────────────┐
│   LISTINGS        │  │  ADMIN_LOGS    │  │    MESSAGES         │
├───────────────────┤  ├────────────────┤  ├─────────────────────┤
│ ┌─ id (PK)       │  │ ┌─ id (PK)    │  │ ┌─ id (PK)         │
│ ├─ title         │  │ ├─ action     │  │ ├─ content         │
│ ├─ description   │  │ ├─ description│  │ ├─ status (ENUM)   │
│ ├─ slug (UNIQUE) │  │ ├─ targetType │  │ ├─ attachmentUrls  │
│ ├─ status (ENUM)│  │ ├─ targetId   │  │ ├─ senderId (FK)   │
│ ├─ price        │  │ ├─ changes(JSON)  │ ├─ recipientId (FK)│
│ ├─ currency     │  │ ├─ createdAt  │  │ ├─ listingId (FK) │
│ ├─ originalPrice│  │ ├─ adminId(FK)   │ ├─ createdAt       │
│ ├─ discount     │  │ └─ Indexes:   │  │ ├─ updatedAt      │
│ ├─ city, canton │  │   adminId,    │  │ ├─ deletedAt       │
│ ├─ postalCode   │  │   action,     │  │ └─ Indexes:       │
│ ├─ lat, lng     │  │   createdAt,  │  │   senderId,       │
│ ├─ thumbnailUrl│  │   targetType  │  │   recipientId,    │
│ ├─ mediaUrls(ARRAY)│ └────────────────┤   listingId,      │
│ ├─ tags (ARRAY) │                    │   status,createdAt│
│ ├─ condition    │                    └─────────────────────┘
│ ├─ viewCount    │                            ▲
│ ├─ isFeatured   │                            │
│ ├─ isArchived   │                            │ 1:N
│ ├─ sellerId(FK) │                            │
│ ├─ categoryId(FK)                            │
│ ├─ createdAt    │                    ┌───────┴─────────────┐
│ ├─ updatedAt    │                    │   CATEGORIES        │
│ ├─ publishedAt   │                    ├─────────────────────┤
│ ├─ deletedAt     │                    │ ┌─ id (PK)         │
│ └─ Indexes:     │                    │ ├─ name (UNIQUE)   │
│   sellerId,     │                    │ ├─ slug (UNIQUE)   │
│   categoryId,   │                    │ ├─ description    │
│   status,       │                    │ ├─ icon            │
│   slug,         │                    │ ├─ color           │
│   city,canton,  │                    │ ├─ createdAt      │
│   createdAt,    │                    │ ├─ updatedAt      │
│   price,        │                    │ └─ Indexes:       │
│   isFeatured,   │                    │   slug            │
│   tags          │                    └─────────────────────┘
└────────────────────────────────────────────────────────────────┘
```

## Schema Details

### Users Table
Primary entity for authentication and user profiles.

**Enums:**
- `UserRole`: ADMIN | SELLER | BUYER | MODERATOR

**Key Fields:**
- `email`, `username`: Unique identifiers for login
- `passwordHash`: Encrypted password
- `role`: User type determining permissions
- `isActive`, `isVerified`, `isBanned`: Status flags
- `sellerRating`, `buyerRating`: Aggregate ratings (1-5 scale)
- `deletedAt`: Soft delete timestamp

**Indexes:**
- email (for login queries)
- username (for unique username lookup)
- isActive (for active user filtering)
- isBanned (for filtering banned users)
- createdAt (for temporal queries)

---

### Categories Table
Predefined product categories.

**Default Categories:**
1. Immobilier (Real Estate) - 🏠
2. Véhicules (Vehicles) - 🚗
3. Électronique (Electronics) - 💻
4. Mode & Accessoires (Fashion) - 👗
5. Meubles (Furniture) - 🛋️
6. Loisirs & Divertissement (Leisure) - 🎮
7. Services (Services) - 🔧
8. Emploi (Employment) - 💼

**Key Fields:**
- `slug`: URL-friendly identifier
- `color`: UI representation color
- `icon`: Emoji representation

---

### Listings Table
Product and service postings.

**Enums:**
- `ListingStatus`: DRAFT | ACTIVE | INACTIVE | SOLD | ARCHIVED

**Key Fields:**
- `title`, `description`: Basic information
- `slug`: URL-friendly identifier
- `price`, `currency`: Pricing (CHF default)
- `originalPrice`, `discount`: Sale pricing
- `city`, `canton`, `postalCode`: Location info
- `latitude`, `longitude`: Geographic coordinates
- `mediaUrls`: Array of image/media URLs
- `tags`: Array of searchable tags
- `condition`: Item condition (new, like-new, used, fair)
- `viewCount`: Tracking popularity
- `isFeatured`: Promotion flag
- `publishedAt`: Publication timestamp
- `deletedAt`: Soft delete timestamp

**Indexes:**
- sellerId (query listings by seller)
- categoryId (filter by category)
- status (find active listings)
- slug (URL lookups)
- city, canton (location-based search)
- createdAt (newest first sorting)
- price (price range queries)
- isFeatured (featured listings)
- tags (full-text search optimization)

---

### Messages Table
Communication between users.

**Enums:**
- `MessageStatus`: UNREAD | READ | ARCHIVED

**Key Fields:**
- `content`: Message body
- `attachmentUrls`: Array of file URLs
- `status`: Read status for inbox management
- `listingId`: Optional reference to listing context
- `deletedAt`: Soft delete timestamp

**Relationships:**
- `sender` (User): Who sent the message
- `recipient` (User): Who received the message
- `listing` (Listing): Associated listing (optional)

**Indexes:**
- senderId (sent messages query)
- recipientId (received messages query)
- listingId (listing context)
- status (unread filter)
- createdAt (message chronology)

---

### AdminLogs Table
Audit trail for administrative actions.

**Enums:**
- `AdminLogAction`: 
  - USER_CREATED | USER_UPDATED | USER_DELETED
  - LISTING_CREATED | LISTING_UPDATED | LISTING_DELETED
  - LISTING_APPROVED | LISTING_REJECTED
  - USER_BANNED | CATEGORY_CREATED | CATEGORY_UPDATED | CATEGORY_DELETED

**Key Fields:**
- `action`: Type of administrative action
- `description`: Human-readable description
- `targetType`: Entity type (user, listing, category, etc.)
- `targetId`: ID of affected entity
- `changes`: JSON object storing before/after values
- `createdAt`: When action was performed
- `adminId`: Admin user who performed the action

**Indexes:**
- adminId (admin action history)
- action (filter by action type)
- createdAt (temporal audit trail)
- targetType (entity-specific logs)

---

## Data Relationships

### One-to-Many Relationships

1. **User → Listings** (Seller)
   - A user can have multiple listings
   - Listings require a seller

2. **User → Messages** (Sender/Recipient)
   - A user can send many messages
   - A user can receive many messages

3. **User → AdminLogs** (Admin)
   - An admin can perform many logged actions

4. **Category → Listings**
   - A category has many listings
   - Each listing belongs to one category

5. **Listing → Messages**
   - A listing can be referenced in multiple messages
   - Messages optionally reference a listing

---

## Indexing Strategy

### Search Optimization
- **Geographic**: city, canton for Lémanique region filtering
- **Category**: categoryId for browsing
- **Status**: status for active/sold/draft filtering
- **Temporal**: createdAt for "newest first" sorting
- **Price**: price for range queries
- **Popularity**: isFeatured, viewCount

### User Queries
- **Authentication**: email, username
- **Listing browsing**: sellerId (by seller)
- **Status tracking**: isActive, isBanned, isVerified

### Messaging
- **Inbox**: recipientId, status, createdAt
- **Conversation**: senderId, recipientId, listingId

### Audit
- **Admin history**: adminId, action, createdAt
- **Entity tracking**: targetType, targetId, createdAt

---

## Soft Delete Implementation

Soft deletes preserve data while marking as deleted:
- `Users.deletedAt`: Inactive accounts
- `Listings.deletedAt`: Removed listings
- `Messages.deletedAt`: Deleted conversations

**Query Pattern:**
```sql
WHERE deletedAt IS NULL  -- Active records only
WHERE deletedAt IS NOT NULL -- Deleted records
```

---

## Timestamp Fields

All tables include:
- `createdAt`: Record creation time (auto-set)
- `updatedAt`: Last modification time (auto-updated)
- `deletedAt` (optional): Soft delete time (nullable)

---

## Foreign Key Relationships

| From | To | Action |
|------|-----|---------|
| Listing.sellerId | User.id | CASCADE |
| Listing.categoryId | Category.id | SET NULL |
| Message.senderId | User.id | CASCADE |
| Message.recipientId | User.id | CASCADE |
| Message.listingId | Listing.id | SET NULL |
| AdminLog.adminId | User.id | SET NULL |

---

## Enum Values Reference

### UserRole
- ADMIN - Full system access, audit logs
- SELLER - Can create and manage listings
- BUYER - Can purchase and message sellers
- MODERATOR - Can review and moderate content

### ListingStatus
- DRAFT - Created but not published
- ACTIVE - Published and available
- INACTIVE - Paused by seller
- SOLD - Transaction completed
- ARCHIVED - Old listings

### MessageStatus
- UNREAD - Not yet read by recipient
- READ - Viewed by recipient
- ARCHIVED - Archived by recipient

### AdminLogAction
Actions tracked for audit compliance and platform analytics

---

## Performance Considerations

1. **Pagination**: Use `take` and `skip` for large result sets
2. **Includes**: Carefully select relations to avoid N+1 queries
3. **Indexes**: Leverage indexes for WHERE clauses and sorting
4. **Soft Deletes**: Always include `deletedAt IS NULL` filter
5. **JSON Fields**: Index-friendly change tracking in AdminLogs

---

## Migration Version

Current Schema: 1.0.0
Prisma Version: 5.7.0+
Database: PostgreSQL 14+

---

## Schema Usage Examples

### Get Active Listings in a City
```prisma
const listings = await prisma.listing.findMany({
  where: {
    status: "ACTIVE",
    city: "Genève",
    deletedAt: null
  },
  include: { category: true, seller: true }
});
```

### Get User Messages (Inbox)
```prisma
const messages = await prisma.message.findMany({
  where: {
    recipientId: userId,
    status: "UNREAD",
    deletedAt: null
  },
  orderBy: { createdAt: "desc" }
});
```

### Admin Action Log
```prisma
const logs = await prisma.adminLog.findMany({
  where: {
    action: "LISTING_APPROVED",
    createdAt: { gte: startDate }
  },
  include: { admin: true },
  orderBy: { createdAt: "desc" }
});
```

### Seller Statistics
```prisma
const seller = await prisma.user.findUnique({
  where: { id: sellerId },
  include: {
    listings: {
      where: { status: "ACTIVE", deletedAt: null }
    }
  }
});
```
