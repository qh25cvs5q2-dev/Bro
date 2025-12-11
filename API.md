# Lémanique API Documentation

## Base URL

- Development: `http://localhost:3000`
- Production: `https://api.lemanique.example.com`

## Overview

The Lémanique API provides RESTful endpoints for marketplace operations including listings, categories, users, and messaging.

## Authentication

Currently, basic endpoints are available. For full functionality, implement:
- JWT token authentication
- OAuth2 integration
- Session management

## Endpoints

### Health Check

#### GET /health
Check API server status.

**Response (200 OK):**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

### Listings

#### GET /listings
Retrieve active listings with pagination and filtering.

**Query Parameters:**
- `limit` (number): Items per page (default: 20, max: 100)
- `offset` (number): Pagination offset (default: 0)
- `category` (string): Filter by category slug
- `city` (string): Filter by city
- `canton` (string): Filter by canton
- `minPrice` (number): Minimum price filter
- `maxPrice` (number): Maximum price filter
- `sortBy` (string): Sort field (createdAt, price, viewCount)
- `order` (string): asc or desc (default: desc)
- `search` (string): Full-text search in title and description

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "clg1234567890",
      "title": "iPhone 13 Pro - Like New",
      "description": "Excellent condition, barely used...",
      "slug": "iphone-13-pro-like-new",
      "status": "ACTIVE",
      "price": 999.00,
      "currency": "CHF",
      "originalPrice": 1299.00,
      "discount": 23,
      "city": "Genève",
      "canton": "GE",
      "postalCode": "1200",
      "latitude": 46.202,
      "longitude": 6.1431,
      "thumbnailUrl": "https://...",
      "mediaUrls": ["https://..."],
      "tags": ["electronics", "iphone"],
      "condition": "like-new",
      "viewCount": 245,
      "isFeatured": true,
      "createdAt": "2024-01-10T08:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z",
      "publishedAt": "2024-01-10T08:00:00Z",
      "seller": {
        "id": "user123",
        "username": "marie_seller",
        "avatar": "https://...",
        "sellerRating": 4.8,
        "sellerReviewCount": 24
      },
      "category": {
        "id": "cat123",
        "name": "Électronique",
        "slug": "electronique",
        "icon": "💻",
        "color": "#95E1D3"
      }
    }
  ],
  "pagination": {
    "total": 145,
    "limit": 20,
    "offset": 0,
    "pages": 8
  }
}
```

**Errors:**
- `400 Bad Request`: Invalid filter parameters
- `500 Internal Server Error`: Database error

---

#### GET /listings/:id
Get detailed information about a specific listing.

**Path Parameters:**
- `id` (string): Listing ID

**Response (200 OK):**
```json
{
  "id": "clg1234567890",
  "title": "iPhone 13 Pro - Like New",
  "description": "Excellent condition, barely used...",
  "slug": "iphone-13-pro-like-new",
  "status": "ACTIVE",
  "price": 999.00,
  "currency": "CHF",
  "originalPrice": 1299.00,
  "discount": 23,
  "city": "Genève",
  "canton": "GE",
  "postalCode": "1200",
  "latitude": 46.202,
  "longitude": 6.1431,
  "thumbnailUrl": "https://...",
  "mediaUrls": ["https://..."],
  "tags": ["electronics", "iphone"],
  "condition": "like-new",
  "viewCount": 246,
  "isFeatured": true,
  "createdAt": "2024-01-10T08:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z",
  "publishedAt": "2024-01-10T08:00:00Z",
  "seller": {
    "id": "user123",
    "username": "marie_seller",
    "firstName": "Marie",
    "lastName": "Dupont",
    "avatar": "https://...",
    "bio": "Vendeur de biens de qualité à Genève",
    "phone": "+41798765432",
    "sellerRating": 4.8,
    "sellerReviewCount": 24,
    "isVerified": true
  },
  "category": {
    "id": "cat123",
    "name": "Électronique",
    "slug": "electronique",
    "description": "Téléphones, ordinateurs, appareils électroniques",
    "icon": "💻",
    "color": "#95E1D3"
  }
}
```

**Errors:**
- `404 Not Found`: Listing not found
- `500 Internal Server Error`: Database error

---

#### POST /listings (Protected)
Create a new listing.

**Request Body:**
```json
{
  "title": "iPhone 13 Pro - Like New",
  "description": "Excellent condition, barely used",
  "categoryId": "cat123",
  "price": 999.00,
  "currency": "CHF",
  "originalPrice": 1299.00,
  "discount": 23,
  "city": "Genève",
  "canton": "GE",
  "postalCode": "1200",
  "latitude": 46.202,
  "longitude": 6.1431,
  "mediaUrls": ["https://..."],
  "tags": ["electronics", "iphone"],
  "condition": "like-new"
}
```

**Response (201 Created):**
Returns created listing object with ID

**Errors:**
- `400 Bad Request`: Validation error
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Insufficient permissions
- `500 Internal Server Error`: Database error

---

#### PUT /listings/:id (Protected)
Update an existing listing.

**Path Parameters:**
- `id` (string): Listing ID

**Request Body:** Same as POST

**Response (200 OK):**
Returns updated listing object

**Errors:**
- `400 Bad Request`: Validation error
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Not listing owner
- `404 Not Found`: Listing not found
- `500 Internal Server Error`: Database error

---

#### DELETE /listings/:id (Protected)
Soft-delete a listing.

**Response (204 No Content)**

**Errors:**
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Not listing owner
- `404 Not Found`: Listing not found
- `500 Internal Server Error`: Database error

---

### Categories

#### GET /categories
Retrieve all available categories.

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "cat1",
      "name": "Immobilier",
      "slug": "immobilier",
      "description": "Maisons, appartements, terrains",
      "icon": "🏠",
      "color": "#FF6B6B",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    },
    {
      "id": "cat2",
      "name": "Véhicules",
      "slug": "vehicules",
      "description": "Voitures, motos, vélos, bateaux",
      "icon": "🚗",
      "color": "#4ECDC4",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### Users

#### GET /users/:id
Get public user profile.

**Response (200 OK):**
```json
{
  "id": "user123",
  "username": "marie_seller",
  "firstName": "Marie",
  "lastName": "Dupont",
  "avatar": "https://...",
  "bio": "Vendeur de biens de qualité à Genève",
  "sellerRating": 4.8,
  "sellerReviewCount": 24,
  "buyerRating": 4.9,
  "buyerReviewCount": 15,
  "isVerified": true,
  "createdAt": "2024-01-01T00:00:00Z"
}
```

---

### Messages

#### GET /messages (Protected)
Get user's messages.

**Query Parameters:**
- `status` (string): UNREAD | READ | ARCHIVED
- `conversationWith` (string): Filter by user ID
- `limit` (number): Results per page
- `offset` (number): Pagination offset

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "msg123",
      "content": "Is this item still available?",
      "status": "READ",
      "sender": {
        "id": "user456",
        "username": "jean_buyer",
        "avatar": "https://..."
      },
      "recipient": {
        "id": "user123",
        "username": "marie_seller",
        "avatar": "https://..."
      },
      "listing": {
        "id": "list123",
        "title": "iPhone 13 Pro",
        "slug": "iphone-13-pro-like-new"
      },
      "createdAt": "2024-01-15T08:00:00Z",
      "attachmentUrls": []
    }
  ],
  "pagination": {
    "total": 12,
    "limit": 20,
    "offset": 0
  }
}
```

---

#### POST /messages (Protected)
Send a new message.

**Request Body:**
```json
{
  "content": "Is this item still available?",
  "recipientId": "user123",
  "listingId": "list123",
  "attachmentUrls": []
}
```

**Response (201 Created):**
Returns created message object

---

#### PUT /messages/:id (Protected)
Mark message as read.

**Request Body:**
```json
{
  "status": "READ"
}
```

**Response (200 OK):**
Returns updated message

---

### Search

#### GET /search
Full-text search across listings.

**Query Parameters:**
- `q` (string, required): Search query
- `category` (string): Filter by category
- `city` (string): Filter by city
- `minPrice` (number): Min price
- `maxPrice` (number): Max price
- `radius` (number): Search radius in km (if location provided)
- `latitude` (number): Latitude for radius search
- `longitude` (number): Longitude for radius search
- `sortBy` (string): relevance | price | createdAt | viewCount
- `limit` (number): Results per page
- `offset` (number): Pagination offset

**Response (200 OK):**
Same format as GET /listings

---

## Error Responses

### Standard Error Format
```json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "The requested resource was not found",
    "details": {
      "resourceType": "listing",
      "resourceId": "invalid-id"
    }
  }
}
```

### Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| INVALID_INPUT | 400 | Request validation failed |
| RESOURCE_NOT_FOUND | 404 | Requested resource doesn't exist |
| UNAUTHORIZED | 401 | Authentication required |
| FORBIDDEN | 403 | Insufficient permissions |
| CONFLICT | 409 | Resource already exists |
| RATE_LIMITED | 429 | Too many requests |
| INTERNAL_ERROR | 500 | Server error |

---

## Rate Limiting

- **Anonymous Users**: 100 requests/hour per IP
- **Authenticated Users**: 1000 requests/hour per user
- **Burst Limit**: 10 requests/second

Rate limit headers:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1642252800
```

---

## Pagination

All list endpoints support pagination with:
- `limit`: Number of items (default: 20, max: 100)
- `offset`: Items to skip (default: 0)

Response includes pagination metadata:
```json
{
  "data": [...],
  "pagination": {
    "total": 145,
    "limit": 20,
    "offset": 0,
    "pages": 8
  }
}
```

---

## Sorting

Supported sort fields vary by endpoint. Use `sortBy` and `order`:
- `sortBy`: Field name (e.g., "createdAt", "price")
- `order`: "asc" or "desc"

Example:
```
GET /listings?sortBy=price&order=asc
```

---

## Filtering

### Location-based Filtering
```
GET /listings?city=Genève&canton=GE
```

### Price Range
```
GET /listings?minPrice=100&maxPrice=1000
```

### Category
```
GET /listings?category=electronique
```

### Status
```
GET /listings?status=ACTIVE
```

---

## Response Headers

All responses include:
```
Content-Type: application/json
X-Request-ID: unique-id-for-tracking
X-API-Version: 1.0
Cache-Control: public, max-age=300
```

---

## Versioning

API version is specified in:
- `X-API-Version` header
- URL path (future): `/api/v1/listings`

Current Version: 1.0

---

## Webhooks (Future)

Future webhook support for:
- Listing status changes
- New messages
- User activity
- Admin actions

---

## SDK/Client Libraries

### JavaScript/TypeScript
```bash
npm install @lemanique/sdk
```

```typescript
import { LemoniaqueClient } from '@lemanique/sdk';

const client = new LemoniaqueClient({
  baseURL: 'https://api.lemanique.example.com',
  token: 'your-api-token'
});

const listings = await client.listings.list();
```

---

## Best Practices

1. **Caching**: Cache category and user data
2. **Pagination**: Always use pagination for list endpoints
3. **Error Handling**: Implement proper error handling
4. **Rate Limiting**: Respect rate limits and implement backoff
5. **Batch Operations**: Group multiple requests when possible
6. **Filtering**: Use efficient filters to reduce payload
7. **Search**: Use full-text search for better UX

---

## Support

- Documentation: https://docs.lemanique.example.com
- Issues: https://github.com/yourorg/lemanique/issues
- Email: api-support@lemanique.example.com
