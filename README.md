# Lémanique - Marketplace Platform

A modern, full-stack marketplace platform for the Lémanique region (Lake Geneva area), built with TypeScript, Next.js, Express, and PostgreSQL using Prisma ORM.

## Overview

Lémanique is a peer-to-peer marketplace connecting buyers and sellers around the Lake Geneva region (including Genève, Lausanne, Vevey, Montreux, and surrounding Swiss and French communities).

### Key Features

- **User Management**: Multi-role system (Admin, Seller, Buyer, Moderator)
- **Listings**: Create and manage product listings with rich media support
- **Categories**: Organized product categories with metadata
- **Messaging**: Direct communication between buyers and sellers
- **Admin System**: Comprehensive admin logs for audit trails
- **Location-based Search**: Optimized queries for Lémanique region
- **Soft Deletes**: Data preservation with soft-delete flags
- **Rating System**: User rating aggregates for buyers and sellers

## Project Structure

```
lemanique/
├── packages/
│   ├── backend/          # Express.js API server
│   │   ├── src/         # TypeScript source code
│   │   ├── prisma/      # Prisma schema and migrations
│   │   └── package.json
│   └── frontend/        # Next.js web application
│       ├── pages/       # Next.js pages
│       └── package.json
├── package.json         # Root monorepo configuration
└── README.md           # This file
```

## Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL 14+

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository>
   cd lemanique
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Backend:
   ```bash
   cd packages/backend
   cp .env.example .env
   # Edit .env with your database credentials
   ```

   Frontend:
   ```bash
   cd packages/frontend
   cp .env.example .env.local
   # Edit .env.local with your API URL
   ```

4. **Setup PostgreSQL database**
   ```bash
   # Create database
   createdb lemanique
   ```

5. **Run Prisma migrations**
   ```bash
   npm run prisma:migrate
   ```

6. **Seed the database**
   ```bash
   npm run prisma:seed
   ```

## Development

### Run Backend Server
```bash
npm run dev:backend
```
Server runs on `http://localhost:3000`

### Run Frontend
```bash
npm run dev:frontend
```
Frontend runs on `http://localhost:3001`

### Generate Prisma Client
```bash
npm run prisma:generate
```

### Open Prisma Studio
```bash
cd packages/backend && npm run prisma:studio
```

## Building for Production

```bash
npm run build
```

## Database Schema

The database includes the following core entities:

### Users
- Authentication and profile management
- Multi-role support (Admin, Seller, Buyer, Moderator)
- Rating aggregates for sellers and buyers
- Soft delete support

### Listings
- Product/service postings with rich media
- Location-aware with coordinates
- Pricing with discount support
- Status tracking (Draft, Active, Inactive, Sold, Archived)
- Search optimization with tags and indexes

### Categories
- 8 default categories covering:
  - Real Estate (Immobilier)
  - Vehicles (Véhicules)
  - Electronics (Électronique)
  - Fashion & Accessories (Mode & Accessoires)
  - Furniture (Meubles)
  - Leisure & Entertainment (Loisirs & Divertissement)
  - Services (Services)
  - Employment (Emploi)

### Messages
- Direct buyer-seller communication
- Attachment support
- Message status tracking
- Soft delete support

### Admin Logs
- Comprehensive audit trail
- Action tracking for critical operations
- JSON change tracking
- Temporal indexing

## API Endpoints

### Listings
- `GET /listings` - List active listings
- `GET /listings/:id` - Get listing details

### Categories
- `GET /categories` - List all categories

### Health
- `GET /health` - Server health check

## Seed Data

The database is pre-populated with:
- 8 default categories
- 3 sample users (Admin, Seller, Buyer)
- 12 sample listings across Lémanique region
- Sample messages
- Sample admin logs

### Lémanique Locations Included
- Genève (Geneva)
- Lausanne
- Montreux
- Vevey
- Nyon
- Morges
- Thonon-les-Bains

## Technology Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Dev Tools**: tsx, TypeScript

### Frontend
- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: (To be configured)
- **Client**: Prisma Client

### Infrastructure
- **Architecture**: Monorepo with npm workspaces
- **Package Manager**: npm
- **Git**: Feature branch workflow

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/lemanique
NODE_ENV=development
PORT=3000
API_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3001
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Database Migrations

### Create new migration
```bash
cd packages/backend
npx prisma migrate dev --name <migration_name>
```

### Reset database (development only)
```bash
cd packages/backend
npx prisma migrate reset
```

## Contributing

Follow the existing code style and conventions:
- Use TypeScript for type safety
- Follow naming conventions (camelCase for variables, PascalCase for types)
- Add appropriate indexes for search filters
- Use soft deletes for data preservation
- Document API endpoints and database changes

## License

MIT

## Support

For issues and questions, please refer to the documentation or contact the development team.
