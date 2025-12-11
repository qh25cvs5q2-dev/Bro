# Getting Started with Lémanique

Quick start guide for developers.

## 5-Minute Setup

### 1. Prerequisites
- Node.js 18+
- PostgreSQL 14+ (or Docker)
- Git

### 2. Clone & Install
```bash
cd lemanique
npm install
```

### 3. Database Setup

**Option A: Local PostgreSQL**
```bash
# Create database
createdb lemanique

# Set up connection string
cat > packages/backend/.env << EOF
DATABASE_URL="postgresql://postgres@localhost:5432/lemanique?schema=public"
NODE_ENV=development
PORT=3000
API_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3001
EOF
```

**Option B: Docker**
```bash
docker run --name lemanique-db \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=lemanique \
  -p 5432:5432 \
  -d postgres:15-alpine

# Add to .env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/lemanique?schema=public"
```

### 4. Initialize Database
```bash
cd packages/backend
npx prisma migrate dev
npm run seed
cd ../..
```

### 5. Start Development
```bash
# Terminal 1: Backend
npm run dev:backend

# Terminal 2: Frontend
npm run dev:frontend
```

Done! 🎉
- Backend: http://localhost:3000
- Frontend: http://localhost:3001 (when ready)
- Database UI: `cd packages/backend && npx prisma studio`

---

## Common Commands

### Backend Development
```bash
# Start dev server with hot reload
npm run dev:backend

# Build for production
npm run build

# Run Prisma Studio (GUI for database)
cd packages/backend && npx prisma studio

# Check database migrations
cd packages/backend && npx prisma migrate status

# Create new migration after schema change
cd packages/backend && npx prisma migrate dev --name <name>
```

### Database
```bash
# Reseed database
npm run prisma:seed

# View database directly
psql -d lemanique

# Backup database
pg_dump lemanique > backup.sql
```

### Project Structure
```
lemanique/
├── packages/backend/        # Express API + Prisma
│   ├── src/                # TypeScript source code
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   ├── seed.ts         # Sample data script
│   │   └── migrations/     # Schema migrations
│   └── package.json
├── packages/frontend/       # Next.js app (future)
└── Documentation (README, SCHEMA, API, etc.)
```

---

## Database Structure

### Users
- Roles: ADMIN, SELLER, BUYER, MODERATOR
- Ratings and review counts
- Soft delete support

### Listings
- Product/service postings
- Rich media support (images)
- Location-based (Lémanique region)
- Status: DRAFT, ACTIVE, INACTIVE, SOLD, ARCHIVED

### Categories
- 8 pre-configured categories
- Emoji and color coded

### Messages
- User-to-user communication
- Linked to listings

### Admin Logs
- Audit trail for platform actions

---

## Sample Data

The seed script creates:
- **Users**: Admin, Seller, Buyer test accounts
- **Listings**: 12 sample products
- **Categories**: 8 default categories
- **Locations**: 7 Lémanique region cities

Default Admin:
- Email: admin@lemanique.ch
- Username: admin

Default Seller:
- Email: seller@lemanique.ch
- Username: marie_seller

Default Buyer:
- Email: buyer@lemanique.ch
- Username: jean_buyer

---

## API Endpoints (Ready)

### Listings
- `GET /listings` - List active listings
- `GET /listings/:id` - Get listing details

### Categories
- `GET /categories` - Get all categories

### Health
- `GET /health` - Server status

---

## Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL is running
psql -U postgres

# Verify connection string in .env
echo $DATABASE_URL

# Test connection
npx prisma db execute --stdin < /dev/null
```

### Prisma Generate Error
```bash
# Clear and regenerate
rm -rf prisma/generated
npx prisma generate --force
```

### Port Already in Use
```bash
# Backend on 3000
lsof -i :3000
kill -9 <PID>
```

---

## Next Steps

1. **Review Schema**: See `SCHEMA.md` for full documentation
2. **Explore API**: See `API.md` for all endpoints
3. **Database Setup**: See `DATABASE_SETUP.md` for advanced configuration
4. **Deployment**: See `DEPLOYMENT.md` for production setup

---

## Documentation Links

- [Main README](./README.md) - Project overview
- [Schema Documentation](./SCHEMA.md) - Database ERD and details
- [API Documentation](./API.md) - API endpoints and examples
- [Database Setup](./DATABASE_SETUP.md) - Database configuration
- [Deployment Guide](./DEPLOYMENT.md) - Production deployment
- [Implementation Summary](./IMPLEMENTATION_SUMMARY.md) - What's implemented

---

## Support

For issues:
1. Check the relevant documentation
2. Review error messages
3. Check database connection
4. Verify environment variables
5. Check PostgreSQL is running

---

## Development Tips

1. **Use Prisma Studio** for interactive database exploration
2. **Watch the logs** - both backend and database
3. **Test queries** in Prisma Studio before code
4. **Check types** - TypeScript catches many errors
5. **Review schema** when adding features

Happy coding! 🚀
