# Migration Features - Bricabroc Switcher Guide

This document outlines the migration features designed to make switching from Ricardo and Anibis to Bricabroc as simple as possible.

## Overview

The Bricabroc Switcher is a comprehensive toolset designed to help users migrate from Ricardo and Anibis with minimal friction. The goal is to reduce the migration time to under 10 minutes for typical users.

## Core Features

### 1. Bulk Import Tool

#### Import from Ricardo
```typescript
interface RicardoImportConfig {
  profileUrl: string;
  importActive: boolean;
  importArchived: boolean;
  selectedCategories?: string[];
}

async function importFromRicardo(config: RicardoImportConfig) {
  // 1. Scrape or API call to Ricardo profile
  // 2. Extract listing data (title, description, price, images)
  // 3. Download and rehost images
  // 4. Map categories to Bricabroc taxonomy
  // 5. Create draft listings
  // 6. Allow user review before publishing
}
```

**Features:**
- Automatic image download and optimization
- Category mapping (Ricardo → Bricabroc)
- Price conversion if needed
- Metadata preservation
- Draft mode for review
- Batch processing (10-20 listings at a time)
- Progress tracking

#### Import from Anibis
```typescript
interface AnibisImportConfig {
  profileUrl: string;
  filterByLocation?: boolean;
  targetLocation?: string;
}

async function importFromAnibis(config: AnibisImportConfig) {
  // Similar to Ricardo import
  // Handle Anibis-specific data structure
}
```

### 2. One-Click Profile Setup

#### Auto-Profile Generation
```typescript
interface ProfileData {
  name: string;
  bio?: string;
  location: string;
  phone?: string;
  email: string;
  avatar?: string;
  preferences: {
    notifications: boolean;
    emailAlerts: boolean;
    categories: string[];
  };
}

async function createProfileFromRicardo(ricardoProfile: any): Promise<ProfileData> {
  return {
    name: ricardoProfile.username,
    bio: ricardoProfile.bio || '',
    location: detectLocation(ricardoProfile),
    email: getUserEmail(),
    preferences: {
      notifications: true,
      emailAlerts: true,
      categories: extractCategories(ricardoProfile.listings)
    }
  };
}
```

**Extracted Data:**
- Display name
- Location (city/region)
- Contact preferences
- Favorite categories (from listing history)
- Profile picture (if public)
- Bio/description

### 3. Smart Data Mapping

#### Category Mapping
```typescript
const categoryMap: Record<string, string> = {
  // Ricardo → Bricabroc
  'Elektronik & Computer': 'Électronique',
  'Fahrzeuge': 'Véhicules',
  'Mode & Accessoires': 'Mode',
  'Haus & Garten': 'Maison & Jardin',
  // ... more mappings
};

// Anibis → Bricabroc
const anibisMap: Record<string, string> = {
  'Informatique': 'Électronique',
  'Voitures': 'Véhicules',
  // ... more mappings
};
```

#### Price Handling
```typescript
function normalizePrice(price: string | number, currency: string): number {
  // Handle "CHF 150.-" → 150
  // Handle "150 CHF" → 150
  // Handle "à discuter" → 0 (negotiable)
  // Handle "gratuit" → 0
}
```

#### Location Normalization
```typescript
function normalizeLocation(location: string): string {
  const locationMap: Record<string, string> = {
    'GE': 'Genève',
    'Geneva': 'Genève',
    'Genf': 'Genève',
    'VD': 'Vaud',
    'Lausanne': 'Lausanne',
    // ... more mappings
  };
  return locationMap[location] || location;
}
```

### 4. Image Optimization

#### Image Processing Pipeline
```typescript
interface ImageProcessing {
  download: (url: string) => Promise<Buffer>;
  optimize: (buffer: Buffer) => Promise<Buffer>;
  generateThumbnail: (buffer: Buffer) => Promise<Buffer>;
  upload: (buffer: Buffer) => Promise<string>;
}

async function processListingImages(imageUrls: string[]): Promise<string[]> {
  return Promise.all(imageUrls.map(async (url) => {
    const buffer = await download(url);
    const optimized = await optimize(buffer); // WebP/AVIF
    const thumbnail = await generateThumbnail(optimized);
    const uploadedUrl = await upload(optimized);
    return uploadedUrl;
  }));
}
```

**Optimization Steps:**
1. Download original images
2. Convert to WebP/AVIF (70% size reduction)
3. Generate thumbnails (multiple sizes)
4. Remove EXIF data (privacy)
5. Upload to CDN
6. Update listing with new URLs

### 5. Migration Dashboard

#### UI Components
```typescript
interface MigrationDashboard {
  progress: {
    total: number;
    completed: number;
    failed: number;
    pending: number;
  };
  listings: MigratedListing[];
  errors: MigrationError[];
  actions: {
    retry: (listingId: string) => void;
    edit: (listingId: string) => void;
    delete: (listingId: string) => void;
    publishAll: () => void;
  };
}

interface MigratedListing {
  id: string;
  originalUrl: string;
  status: 'draft' | 'published' | 'failed';
  title: string;
  images: string[];
  category: string;
  price: number;
  errors?: string[];
}
```

#### Dashboard Features
- Real-time progress tracking
- Preview imported listings
- Edit before publishing
- Batch actions (publish all, delete all)
- Error handling and retry
- Export summary

### 6. Validation & Quality Checks

#### Pre-Publish Validation
```typescript
interface ValidationRule {
  check: (listing: Listing) => boolean;
  message: string;
  severity: 'error' | 'warning';
}

const validationRules: ValidationRule[] = [
  {
    check: (l) => l.title.length >= 10,
    message: 'Title too short (min 10 characters)',
    severity: 'error'
  },
  {
    check: (l) => l.images.length > 0,
    message: 'No images found',
    severity: 'warning'
  },
  {
    check: (l) => l.price > 0 || l.price === 0,
    message: 'Invalid price',
    severity: 'error'
  },
  {
    check: (l) => l.description.length >= 50,
    message: 'Description too short (recommend 50+ chars)',
    severity: 'warning'
  },
  {
    check: (l) => !containsSpamWords(l.description),
    message: 'Potential spam detected',
    severity: 'warning'
  }
];
```

### 7. Migration Bonuses

#### First-Time Migrator Benefits
```typescript
interface MigrationBonus {
  visibilityBoost: {
    duration: number; // 30 days
    multiplier: number; // 1.3x (30% boost)
  };
  badges: string[]; // ['new_seller', 'migrator']
  features: string[]; // ['featured_listing', 'priority_support']
  credits?: number; // Future use (premium features)
}

function applyMigrationBonus(userId: string): MigrationBonus {
  return {
    visibilityBoost: {
      duration: 30 * 24 * 60 * 60 * 1000, // 30 days in ms
      multiplier: 1.3
    },
    badges: ['nouveau_vendeur', 'ex_ricardo', 'migrator_2024'],
    features: ['featured_first_week', 'priority_support'],
  };
}
```

## Migration User Flow

### Step 1: Connect Account
1. User clicks "Migrer depuis Ricardo/Anibis"
2. Choose source platform (Ricardo or Anibis)
3. Enter profile URL or username
4. Authenticate (if API available) or provide manual approval
5. System fetches public listings

### Step 2: Select Listings
1. Display all found listings with previews
2. Allow bulk select/deselect
3. Show import summary (X listings, Y images, Z total size)
4. Option to filter by category, date, status
5. Click "Importer les annonces sélectionnées"

### Step 3: Processing
1. Show progress bar with real-time updates
2. Display processing steps:
   - Downloading images...
   - Optimizing photos...
   - Mapping categories...
   - Creating drafts...
3. Handle errors gracefully
4. Average time: 5-8 minutes for 10-20 listings

### Step 4: Review & Edit
1. Dashboard with all imported listings
2. Preview each listing
3. Edit if needed (title, description, price, images)
4. Fix any validation errors
5. Option to publish individually or in batch

### Step 5: Publish
1. Click "Publier tout"
2. Listings go live on Bricabroc
3. Confirmation email with summary
4. Apply migration bonus (30 days visibility boost)
5. Show "Next Steps" guide

### Step 6: Follow-up
1. Email sequence:
   - Day 0: Welcome + migration success
   - Day 3: Tips for better listings
   - Day 7: First week performance report
   - Day 14: How to engage with buyers
   - Day 30: Bonus expiring soon reminder
2. In-app notifications
3. Performance dashboard

## Technical Implementation

### API Endpoints (Future)
```typescript
// POST /api/migration/start
{
  platform: 'ricardo' | 'anibis',
  profileUrl: string,
  options: ImportOptions
}

// GET /api/migration/status/:jobId
{
  jobId: string,
  status: 'pending' | 'processing' | 'completed' | 'failed',
  progress: number,
  listings: Listing[]
}

// POST /api/migration/publish
{
  jobId: string,
  listingIds: string[]
}

// POST /api/migration/cancel/:jobId
```

### Database Schema
```sql
CREATE TABLE migrations (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  platform VARCHAR(20), -- 'ricardo' or 'anibis'
  source_url TEXT,
  status VARCHAR(20),
  listings_total INT,
  listings_imported INT,
  listings_failed INT,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  metadata JSONB
);

CREATE TABLE migrated_listings (
  id UUID PRIMARY KEY,
  migration_id UUID REFERENCES migrations(id),
  original_url TEXT,
  original_id VARCHAR(100),
  listing_id UUID REFERENCES listings(id),
  status VARCHAR(20),
  errors JSONB,
  created_at TIMESTAMP
);
```

## Error Handling

### Common Issues & Solutions
1. **Images not accessible**: Fallback to placeholder, notify user
2. **Invalid category**: Use "Divers" category, flag for manual review
3. **Price not found**: Set as "Prix à discuter"
4. **Location unclear**: Ask user to specify
5. **Rate limiting**: Queue and retry with exponential backoff

### User Communication
```typescript
interface MigrationError {
  listingId: string;
  title: string;
  error: string;
  resolution: string;
  canRetry: boolean;
}

const errorMessages = {
  image_download_failed: {
    user: "Impossible de télécharger certaines images",
    resolution: "Vous pouvez les ajouter manuellement après publication",
    canRetry: true
  },
  invalid_category: {
    user: "Catégorie non reconnue",
    resolution: "Placé dans 'Divers', vous pouvez modifier",
    canRetry: false
  },
  // ... more error types
};
```

## Success Metrics

### Track These Metrics
- Migration start rate (% of visitors who start)
- Migration completion rate (% who finish)
- Average time to complete
- Number of listings imported per user
- Success rate per listing
- User satisfaction (survey)
- Retention after migration (30, 60, 90 days)

### Targets
- Migration completion rate: >80%
- Average time: <10 minutes
- Success rate per listing: >95%
- User satisfaction: >4.5/5
- 30-day retention: >70%

## Future Enhancements

### Phase 2
- [ ] Browser extension for one-click import
- [ ] Scheduled imports (keep in sync)
- [ ] Import from Facebook Marketplace
- [ ] Import from Tutti.ch
- [ ] CSV export from competitors
- [ ] WhatsApp integration for images

### Phase 3
- [ ] AI-powered listing enhancement
  - Better titles and descriptions
  - Category suggestion
  - Price recommendation
  - Image quality improvement
- [ ] Bulk operations (edit multiple at once)
- [ ] Migration analytics dashboard
- [ ] Competitor comparison reports

### Phase 4
- [ ] Mobile app migration tool
- [ ] QR code import (scan from computer)
- [ ] Voice-guided migration
- [ ] Video tutorials in-app
- [ ] Live chat support during migration

## Marketing Integration

### Migration Guide Content
- ✅ Landing page (`/switcher`)
- ✅ Step-by-step tutorial
- ✅ Video walkthrough (future)
- FAQ section
- Success stories
- Before/after comparisons

### Promotional Strategy
- Email campaign to Ricardo/Anibis users
- Targeted ads "Tired of Ricardo?"
- Social proof (X users migrated)
- Limited-time bonus offers
- Referral program (bring your friends)

## Support & Documentation

### Help Resources
1. **Migration Guide** (detailed written guide)
2. **Video Tutorial** (5-minute walkthrough)
3. **FAQ** (common questions)
4. **Troubleshooting** (error solutions)
5. **Live Chat** (during migration)
6. **Email Support** (support@bricabroc.ch)
7. **Community Forum** (peer help)

### Support Availability
- Live chat: Mon-Fri 9am-6pm
- Email: 24/7 (response within 4 hours)
- Phone: Mon-Fri 10am-5pm
- Self-service: 24/7

## Conclusion

The Bricabroc Switcher is designed to eliminate all friction from migrating away from Ricardo and Anibis. Key principles:

1. **Speed**: <10 minutes end-to-end
2. **Simplicity**: 3 steps, minimal input required
3. **Safety**: Review before publishing
4. **Support**: Help available at every step
5. **Incentive**: Bonuses for migrating

This comprehensive migration experience is a key competitive advantage that will help Bricabroc capture users escaping from Ricardo and Anibis.
