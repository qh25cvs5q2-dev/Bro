# Database Setup Guide

## Overview

Lémanique uses PostgreSQL as the primary database, managed through Prisma ORM.

## Prerequisites

- PostgreSQL 14 or higher
- PostgreSQL client tools (psql)
- Node.js 18+
- npm or yarn

## Installation

### macOS (using Homebrew)

```bash
# Install PostgreSQL
brew install postgresql@15

# Start PostgreSQL service
brew services start postgresql@15

# Verify installation
psql --version
```

### Linux (Ubuntu/Debian)

```bash
# Update package manager
sudo apt-get update

# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Verify installation
psql --version
```

### Windows

1. Download installer from https://www.postgresql.org/download/windows/
2. Run the installer
3. Remember the superuser password
4. Add PostgreSQL bin folder to PATH

### Docker

```bash
docker run --name lemanique-db \
  -e POSTGRES_USER=lemanique \
  -e POSTGRES_PASSWORD=secure_password \
  -e POSTGRES_DB=lemanique \
  -p 5432:5432 \
  -d postgres:15-alpine
```

---

## Database Creation

### Using psql

```bash
# Connect to PostgreSQL as superuser
psql -U postgres

# Create database
CREATE DATABASE lemanique;

# Create user with password
CREATE USER lemanique_user WITH PASSWORD 'secure_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE lemanique TO lemanique_user;

# Connect to database
\c lemanique

# Grant schema privileges
GRANT ALL PRIVILEGES ON SCHEMA public TO lemanique_user;

# Verify
\du  # List users
\l   # List databases
```

### Using SQL Script

Create `setup.sql`:
```sql
-- Create user
CREATE USER lemanique_user WITH PASSWORD 'secure_password';

-- Create database
CREATE DATABASE lemanique OWNER lemanique_user;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE lemanique TO lemanique_user;

-- Connect and grant schema privileges
\c lemanique
GRANT ALL PRIVILEGES ON SCHEMA public TO lemanique_user;
```

Run:
```bash
psql -U postgres -f setup.sql
```

---

## Environment Configuration

### .env File Setup

Create `packages/backend/.env`:

```env
# PostgreSQL Connection
DATABASE_URL="postgresql://lemanique_user:secure_password@localhost:5432/lemanique?schema=public"

# Application
NODE_ENV=development
PORT=3000

# API URLs
API_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3001

# Optional: Enable query logging
# DATABASE_LOG_LEVEL=query
```

### Connection String Format

```
postgresql://[user]:[password]@[host]:[port]/[database]?[parameters]
```

Parameters:
- `schema=public`: Default schema
- `sslmode=require`: For production
- `pool_size=10`: Connection pool size
- `max_overflow=20`: Max overflow connections

---

## Prisma Setup

### Initialize Prisma

```bash
cd packages/backend

# Generate Prisma Client
npx prisma generate

# Create migration from schema
npx prisma migrate dev --name init

# Or reset database (development only)
npx prisma migrate reset
```

### Verify Connection

```bash
# Test connection with Prisma Studio
npx prisma studio

# This opens interactive database explorer at http://localhost:5555
```

---

## Running Migrations

### Apply Migrations

```bash
# Apply pending migrations
npx prisma migrate deploy

# View migration status
npx prisma migrate status

# Rollback migrations (development)
npx prisma migrate resolve --rolled-back migration_name
```

### Create New Migration

```bash
# Make schema change in schema.prisma, then:
npx prisma migrate dev --name add_new_field
```

### View Migration History

```bash
# List migrations
npx prisma migrate status

# View migration files
ls prisma/migrations/
```

---

## Seeding Database

### Run Seed Script

```bash
cd packages/backend

# Run seed from package.json
npm run seed

# Or manually
node --loader tsx ./prisma/seed.ts
```

### Seed Script Features

Default seed data includes:
- 8 product categories
- 3 test users (Admin, Seller, Buyer)
- 12 sample listings
- Sample messages
- Admin logs

Categories:
1. Immobilier (Real Estate)
2. Véhicules (Vehicles)
3. Électronique (Electronics)
4. Mode & Accessoires (Fashion)
5. Meubles (Furniture)
6. Loisirs & Divertissement (Leisure)
7. Services (Services)
8. Emploi (Employment)

Sample Locations (Lémanique Region):
- Genève, GE
- Lausanne, VD
- Montreux, VD
- Vevey, VD
- Nyon, VD
- Morges, VD
- Thonon-les-Bains, FR

### Customize Seed

Edit `prisma/seed.ts`:

```typescript
// Add custom categories
const categories = await Promise.all([
  prisma.category.create({
    data: {
      name: "Your Category",
      slug: "your-category",
      description: "...",
      color: "#COLOR",
      icon: "📦",
    }
  }),
]);

// Add custom users
const user = await prisma.user.create({
  data: {
    email: "user@example.com",
    username: "username",
    passwordHash: "hashed_password",
    // ... other fields
  }
});
```

---

## Database Management

### Backup Database

```bash
# Full backup
pg_dump lemanique > backup.sql

# Compressed backup
pg_dump lemanique | gzip > backup.sql.gz

# With specific user
pg_dump -U lemanique_user lemanique > backup.sql

# Specific format
pg_dump -Fc lemanique > backup.dump
```

### Restore Database

```bash
# From SQL file
psql -U postgres -d lemanique -f backup.sql

# From compressed file
gunzip -c backup.sql.gz | psql -U postgres -d lemanique

# From custom format
pg_restore -d lemanique backup.dump
```

### Check Database Size

```bash
# All databases
SELECT datname, pg_size_pretty(pg_database.datsize(oid)) 
FROM pg_database 
WHERE datname = 'lemanique';

# Tables by size
SELECT schemaname, tablename, pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) 
FROM pg_tables 
WHERE schemaname='public' 
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

---

## Monitoring & Performance

### Check Database Statistics

```bash
# Active connections
SELECT datname, usename, state, query 
FROM pg_stat_activity 
WHERE datname = 'lemanique';

# Slow queries (if enabled)
SELECT query, calls, mean_time, max_time 
FROM pg_stat_statements 
WHERE query NOT LIKE 'SELECT' 
ORDER BY mean_time DESC 
LIMIT 10;

# Index usage
SELECT schemaname, tablename, indexname, idx_scan 
FROM pg_stat_user_indexes 
WHERE idx_scan = 0 
ORDER BY tablename;
```

### Maintenance Tasks

```bash
-- Analyze table statistics
ANALYZE;

-- Vacuum and optimize
VACUUM ANALYZE;

-- Reindex tables
REINDEX DATABASE lemanique;

-- Check table structure
\d table_name
```

### Enable Query Logging

In `postgresql.conf`:
```
log_statement = 'all'
log_min_duration_statement = 1000  # Log queries > 1 second
```

Or in connection string:
```
DATABASE_URL="postgresql://...?application_name=lemanique&log_min_duration_statement=1000"
```

---

## Prisma Studio

Interactive GUI for database management:

```bash
npx prisma studio
```

Features:
- View and edit data
- Create new records
- Delete records
- Filter and search
- Export data

Runs on `http://localhost:5555`

---

## Testing with Database

### Reset Database for Tests

```bash
# In test setup
npx prisma migrate reset --skip-seed --skip-generate
```

### Create Test Database

```bash
# Create separate test database
CREATE DATABASE lemanique_test;

# Use in tests with
DATABASE_URL="postgresql://user:password@localhost:5432/lemanique_test"
```

---

## Troubleshooting

### Connection Issues

```bash
# Test connection
psql postgresql://lemanique_user:secure_password@localhost:5432/lemanique

# Check PostgreSQL service
systemctl status postgresql

# Check logs
tail -f /var/log/postgresql/postgresql.log
```

### Connection Refused

```bash
# Verify PostgreSQL is running
psql -U postgres

# Check port
netstat -an | grep 5432

# Restart PostgreSQL
sudo systemctl restart postgresql
```

### Permission Denied

```bash
# Grant all privileges
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO lemanique_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO lemanique_user;
```

### Prisma Issues

```bash
# Regenerate Prisma Client
npx prisma generate --force

# Reset Prisma state
rm -rf prisma/migrations
npx prisma migrate dev --name init
```

---

## Production Database Setup

### Create Production Database

```bash
# Use strong password
CREATE USER lemanique_prod WITH PASSWORD 'very_secure_password_here';

# Create production database
CREATE DATABASE lemanique_prod OWNER lemanique_prod;

# Grant minimal necessary privileges
GRANT CONNECT ON DATABASE lemanique_prod TO lemanique_prod;
GRANT USAGE ON SCHEMA public TO lemanique_prod;
GRANT CREATE ON SCHEMA public TO lemanique_prod;
```

### Production Connection String

```env
DATABASE_URL="postgresql://lemanique_prod:secure_password@prod-db-host:5432/lemanique_prod?schema=public&sslmode=require"
```

### Production Security

1. **SSL/TLS Encryption**
   ```
   sslmode=require
   ```

2. **Strong Passwords**
   - Minimum 16 characters
   - Mix of upper, lower, numbers, symbols

3. **Firewall Rules**
   - Only allow app server IP
   - Use VPC/private networks

4. **Backups**
   - Daily automated backups
   - Off-site replication
   - Regular restore tests

5. **Monitoring**
   - Database performance metrics
   - Connection monitoring
   - Slow query logs

---

## PostgreSQL Configuration

### Recommended Settings

```ini
# postgresql.conf

# Memory
shared_buffers = 256MB
effective_cache_size = 1GB
work_mem = 16MB

# Connections
max_connections = 100

# Logging
log_statement = 'mod'
log_min_duration_statement = 1000
log_line_prefix = '%t [%p]: [%l-1] user=%u,db=%d,app=%a,client=%h '

# Performance
synchronous_commit = local
full_page_writes = on
```

---

## Useful psql Commands

```bash
# Connect to database
psql -U lemanique_user -d lemanique

# In psql:
\c lemanique          # Connect to database
\dt                   # List tables
\d table_name         # Show table structure
\di                   # List indexes
\du                   # List users
\l                    # List databases
\q                    # Quit
```

---

## Resources

- PostgreSQL Documentation: https://www.postgresql.org/docs/
- Prisma Documentation: https://www.prisma.io/docs/
- Connection String Format: https://www.postgresql.org/docs/current/libpq-connect.html#LIBPQ-CONNSTRING
