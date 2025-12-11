# Quick Setup Guide

## Prerequisites Check
```bash
# Check Node.js version (should be 18+)
node --version

# Check PostgreSQL installation
psql --version

# Check npm
npm --version
```

## Step 1: Database Setup

```bash
# Start PostgreSQL (if not running)
# On macOS with Homebrew:
brew services start postgresql

# On Linux:
sudo systemctl start postgresql

# Create database
createdb marketplace

# Or using psql:
psql -U postgres
CREATE DATABASE marketplace;
\q
```

## Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and update these values:
# - DB_PASSWORD (your PostgreSQL password)
# - JWT_SECRET (generate with: openssl rand -base64 32)
# - JWT_REFRESH_SECRET (generate with: openssl rand -base64 32)

# Run database migrations
npm run migrate

# Start backend server
npm run dev
```

Backend should now be running at `http://localhost:3001`

## Step 3: Frontend Setup

```bash
# Open new terminal
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.example .env.local

# Edit .env.local and update:
# - NEXTAUTH_SECRET (generate with: openssl rand -base64 32)

# Start frontend server
npm run dev
```

Frontend should now be running at `http://localhost:3000`

## Step 4: Test the Application

1. Open browser to `http://localhost:3000`
2. Click "Register" and create an account
3. After registration, you'll be automatically logged in
4. Navigate to "Profile" to see your profile
5. Navigate to "Settings" to edit your profile and upload an avatar

## Generating Secure Secrets

Use these commands to generate secure secrets for your environment variables:

```bash
# Generate JWT_SECRET
openssl rand -base64 32

# Generate JWT_REFRESH_SECRET
openssl rand -base64 32

# Generate NEXTAUTH_SECRET
openssl rand -base64 32
```

## Common Issues

### Port Already in Use
```bash
# If port 3001 is in use, change PORT in backend/.env
# If port 3000 is in use, start frontend with different port:
PORT=3002 npm run dev
```

### Database Connection Error
```bash
# Check PostgreSQL is running:
pg_isready

# Check database exists:
psql -U postgres -l | grep marketplace

# Verify credentials in backend/.env match your PostgreSQL setup
```

### Module Not Found Errors
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Testing Authentication Flow

### Test Registration
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test1234",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test1234"
  }'
```

### Test Protected Route
```bash
# Use the accessToken from login response
curl -X GET http://localhost:3001/api/user/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Development Workflow

### Backend Development
```bash
cd backend

# Run with auto-reload
npm run dev

# Run migrations
npm run migrate

# Start without nodemon
npm start
```

### Frontend Development
```bash
cd frontend

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Next Steps

1. **Email Integration**: Implement email service for password reset
2. **File Storage**: Configure S3 or similar for avatar uploads
3. **Database Migrations**: Add migration tracking system
4. **Testing**: Add unit and integration tests
5. **CI/CD**: Set up automated testing and deployment
6. **Monitoring**: Add logging and error tracking
7. **Rate Limiting**: Add rate limiting to API endpoints
8. **Email Verification**: Add email verification for new accounts

## Production Checklist

- [ ] All secrets generated and stored securely
- [ ] Database backups configured
- [ ] HTTPS enabled on both frontend and backend
- [ ] CORS configured for production domain
- [ ] Email service configured
- [ ] File upload storage configured (S3, etc.)
- [ ] Environment variables set in production
- [ ] Database migrations run on production database
- [ ] Error monitoring service configured
- [ ] Rate limiting enabled
- [ ] Security headers configured
- [ ] Database connection pooling optimized
- [ ] Static assets cached and served via CDN
- [ ] Session timeout configured appropriately
