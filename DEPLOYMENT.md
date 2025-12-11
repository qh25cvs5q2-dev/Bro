# Deployment Guide

## Overview

This guide covers deploying Lémanique to production environments.

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn package manager
- Git for version control

## Environment Setup

### Database Setup

1. **Create PostgreSQL Database**
   ```bash
   createdb lemanique_prod
   ```

2. **Set Database Credentials**
   ```bash
   export DATABASE_URL="postgresql://username:password@hostname:5432/lemanique_prod?schema=public"
   ```

### Environment Variables

**Backend (.env)**
```env
DATABASE_URL=postgresql://user:password@hostname:5432/lemanique_prod?schema=public
NODE_ENV=production
PORT=3000
API_URL=https://api.lemanique.example.com
FRONTEND_URL=https://lemanique.example.com
```

**Frontend (.env.production)**
```env
NEXT_PUBLIC_API_URL=https://api.lemanique.example.com
```

## Installation

1. **Clone Repository**
   ```bash
   git clone <repository>
   cd lemanique
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run Prisma Migrations**
   ```bash
   cd packages/backend
   npx prisma migrate deploy
   ```

4. **Seed Initial Data**
   ```bash
   npm run prisma:seed
   ```

5. **Build Packages**
   ```bash
   npm run build
   ```

## Deployment Options

### Option 1: Docker

Create `Dockerfile` for backend:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY packages/backend/package*.json ./packages/backend/
COPY packages/frontend/package*.json ./packages/frontend/

RUN npm install --omit=dev

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["node", "packages/backend/dist/index.js"]
```

Build and run:
```bash
docker build -t lemanique-backend .
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  lemanique-backend
```

### Option 2: Traditional VPS/Cloud Hosting

1. **SSH into server**
   ```bash
   ssh user@hostname
   ```

2. **Install dependencies**
   ```bash
   sudo apt-get update
   sudo apt-get install nodejs npm postgresql
   ```

3. **Deploy application**
   ```bash
   cd /var/www/lemanique
   git pull origin main
   npm install
   npm run prisma:migrate
   npm run build
   npm start &
   ```

### Option 3: PaaS Platforms

#### Vercel (Frontend)
1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically on push

#### Railway/Render (Backend)
1. Connect GitHub repository
2. Configure build command: `npm run build`
3. Configure start command: `node packages/backend/dist/index.js`
4. Add DATABASE_URL secret
5. Deploy

## Database Migrations in Production

### Safe Migration Strategy

1. **Backup Database**
   ```bash
   pg_dump lemanique_prod > backup_$(date +%Y%m%d).sql
   ```

2. **Review Migration**
   ```bash
   cd packages/backend
   npx prisma migrate status
   ```

3. **Apply Migration**
   ```bash
   npx prisma migrate deploy
   ```

4. **Verify Success**
   ```bash
   npx prisma studio
   ```

### Rollback Procedure

```bash
# Restore from backup
psql lemanique_prod < backup_20240101.sql

# Reset migration state
npx prisma migrate resolve --rolled-back init
```

## Performance Optimization

### Database
- Enable pg_stat_statements
- Regular VACUUM and ANALYZE
- Monitor slow queries
- Add appropriate indexes (already configured in schema)

### Application
- Enable gzip compression
- Use CDN for static assets
- Implement caching headers
- Monitor memory usage

### Monitoring Queries
```bash
# Check database size
SELECT pg_database.datname, pg_size_pretty(pg_database.get_db_size(pg_database.datname)) 
FROM pg_database;

# Check slow queries
SELECT query, calls, mean_time FROM pg_stat_statements 
ORDER BY mean_time DESC LIMIT 10;
```

## Security Checklist

- [ ] Use HTTPS/SSL for all connections
- [ ] Set strong database password
- [ ] Enable database backups
- [ ] Configure firewall rules
- [ ] Keep dependencies updated: `npm audit`
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting on API endpoints
- [ ] Implement CORS properly
- [ ] Regular security audits

## Monitoring & Logging

### Application Logging
```bash
# View logs
journalctl -u lemanique -f

# Log rotation
logrotate /etc/logrotate.d/lemanique
```

### Database Monitoring
```sql
-- Active connections
SELECT * FROM pg_stat_activity;

-- Connection limits
SELECT setting FROM pg_settings WHERE name = 'max_connections';

-- Index usage
SELECT schemaname, tablename, indexname, idx_scan 
FROM pg_stat_user_indexes 
ORDER BY idx_scan ASC;
```

## Maintenance Tasks

### Daily
- Monitor application logs
- Check database replication status
- Verify backups completed

### Weekly
- Review slow query logs
- Check disk usage
- Update security patches

### Monthly
- Analyze database statistics
- Archive old logs
- Review audit logs

## Backup Strategy

### Automated Backups
```bash
#!/bin/bash
# /usr/local/bin/backup-lemanique.sh
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/lemanique"

pg_dump lemanique_prod | gzip > $BACKUP_DIR/lemanique_$DATE.sql.gz

# Keep last 30 days
find $BACKUP_DIR -name "lemanique_*.sql.gz" -mtime +30 -delete
```

Schedule with cron:
```bash
# Backup daily at 2 AM
0 2 * * * /usr/local/bin/backup-lemanique.sh
```

## Troubleshooting

### Database Connection Issues
```bash
# Test connection
psql postgresql://user:password@hostname:5432/lemanique_prod

# Check logs
tail -f /var/log/postgresql/postgresql.log
```

### Application Won't Start
```bash
# Check port already in use
lsof -i :3000

# Check logs
journalctl -u lemanique -n 50
```

### Slow Queries
```bash
# Enable query logging
ALTER SYSTEM SET log_min_duration_statement = 1000;
SELECT pg_reload_conf();

# Analyze problematic query
EXPLAIN ANALYZE SELECT ...;
```

## Scaling

### Horizontal Scaling
- Deploy multiple backend instances
- Use load balancer (nginx, HAProxy)
- Implement session persistence

### Vertical Scaling
- Increase server resources
- Upgrade database hardware
- Optimize application code

## Disaster Recovery

### Recovery Time Objective (RTO): 1 hour
### Recovery Point Objective (RPO): 1 day

Recovery Steps:
1. Restore database from backup
2. Deploy application to new server
3. Verify data integrity
4. Switch DNS to new server
5. Notify users of restoration

## Support & Documentation

- GitHub Issues: https://github.com/yourorg/lemanique/issues
- Documentation: See README.md and SCHEMA.md
- Runbooks: Keep in /docs/runbooks
