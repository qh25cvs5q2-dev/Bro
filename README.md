# Marketplace Application

A full-stack marketplace application with secure authentication, user profiles, and comprehensive user management features.

## Features

### Backend (Express API)
- **Secure Authentication**
  - User registration with bcrypt password hashing (10 salt rounds)
  - JWT-based authentication with access tokens (15min expiry)
  - Refresh token mechanism (7 days expiry)
  - Password reset flow with time-limited tokens (1 hour expiry)
  - Token cleanup for expired refresh and reset tokens

- **User Management**
  - User profile CRUD operations
  - Profile picture upload (5MB limit, images only)
  - User statistics (ratings, listings)
  - Server-side input validation
  - Protected routes with JWT middleware

- **Database**
  - PostgreSQL database with relational schema
  - Users, refresh tokens, password reset tokens
  - Listings and ratings with foreign key relationships
  - Indexed queries for performance

### Frontend (Next.js + NextAuth)
- **Authentication UI**
  - Registration page with client-side validation
  - Login page with NextAuth integration
  - Password reset request and confirmation pages
  - Secure session management with HTTP-only cookies

- **User Interface**
  - Protected routes with Next.js middleware
  - Responsive design with Tailwind CSS
  - Profile page showing user info, stats, listings, and ratings
  - Settings page with editable profile fields
  - Avatar upload with image preview
  - Real-time form validation with react-hook-form
  - Loading states and error handling

## Tech Stack

### Backend
- Node.js + Express
- PostgreSQL
- bcrypt (password hashing)
- jsonwebtoken (JWT authentication)
- multer (file uploads)
- validator (input validation)

### Frontend
- Next.js 14 (App Router)
- TypeScript
- NextAuth.js (authentication)
- Tailwind CSS (styling)
- react-hook-form (form management)

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 12+

### Database Setup

1. Create a PostgreSQL database:
```bash
createdb marketplace
```

2. Configure database connection in `backend/.env` (see Configuration section)

3. Run database migrations:
```bash
cd backend
npm install
npm run migrate
```

### Backend Setup

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update environment variables (see Configuration section)

4. Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3001`

### Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Create `.env.local` file from `.env.example`:
```bash
cp .env.example .env.local
```

3. Update environment variables (see Configuration section)

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Configuration

### Backend Environment Variables

Required variables in `backend/.env`:

```env
# Server Configuration
PORT=3001
FRONTEND_URL=http://localhost:3000

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=marketplace
DB_USER=postgres
DB_PASSWORD=your_database_password

# JWT Configuration (IMPORTANT: Change these in production!)
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production-min-32-chars
```

**Security Notes:**
- `JWT_SECRET` and `JWT_REFRESH_SECRET` should be strong, random strings (minimum 32 characters)
- Never commit real secrets to version control
- Use different secrets for development and production
- Generate secrets using: `openssl rand -base64 32`

### Frontend Environment Variables

Required variables in `frontend/.env.local`:

```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-nextauth-key-change-in-production-min-32-chars

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

**Security Notes:**
- `NEXTAUTH_SECRET` should be a strong, random string (minimum 32 characters)
- Generate using: `openssl rand -base64 32`
- Update `NEXTAUTH_URL` for production deployment

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and receive tokens
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout and revoke refresh token
- `POST /api/auth/password-reset/request` - Request password reset
- `POST /api/auth/password-reset/confirm` - Confirm password reset

### User (Protected)
- `GET /api/user/profile` - Get user profile and stats
- `PUT /api/user/profile` - Update user profile
- `POST /api/user/avatar` - Upload profile picture
- `GET /api/user/listings` - Get user listings
- `GET /api/user/ratings` - Get user ratings

### Health
- `GET /api/health` - API health check

## Frontend Routes

### Public Routes
- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/password-reset` - Request password reset
- `/password-reset/confirm` - Confirm password reset

### Protected Routes (require authentication)
- `/profile` - User profile page
- `/settings` - Account settings page

## Security Features

### Password Security
- Minimum 8 characters
- Must contain uppercase letter
- Must contain lowercase letter
- Must contain number
- Hashed with bcrypt (10 salt rounds)

### Token Security
- Access tokens expire after 15 minutes
- Refresh tokens expire after 7 days
- Tokens stored in database for revocation
- Automatic token refresh on expiry
- All refresh tokens revoked on password change

### Input Validation
- Email validation
- Phone number validation
- Input sanitization to prevent XSS
- File upload restrictions (type, size)

### API Security
- CORS configuration
- Protected routes with JWT middleware
- Error handling without exposing sensitive data

## Password Reset Flow

1. User requests password reset with email
2. Backend generates unique reset token (1 hour expiry)
3. Token stored in database
4. In development, token is returned in response
5. In production, send token via email
6. User confirms reset with token and new password
7. All user sessions invalidated after successful reset

## File Uploads

### Avatar Upload
- Supported formats: JPG, PNG, GIF
- Maximum file size: 5MB
- Files stored in `backend/uploads/` directory
- Filenames are unique (timestamp-based)
- URL stored in user profile

## Development

### Running in Development

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

### Database Migrations

To recreate database tables:
```bash
cd backend
npm run migrate
```

## Production Deployment

### Backend
1. Set strong, unique values for all secrets
2. Configure production database
3. Set `NODE_ENV=production`
4. Implement email service for password resets
5. Configure proper CORS origins
6. Set up file upload storage (S3, etc.)
7. Enable HTTPS

### Frontend
1. Set strong `NEXTAUTH_SECRET`
2. Update `NEXTAUTH_URL` to production domain
3. Update `NEXT_PUBLIC_API_URL` to production API
4. Build for production: `npm run build`
5. Enable HTTPS

## Environment Variables Reference

### Backend Required Variables

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| PORT | API server port | 3001 | No (default: 3001) |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:3000 | Yes |
| DB_HOST | Database host | localhost | No (default: localhost) |
| DB_PORT | Database port | 5432 | No (default: 5432) |
| DB_NAME | Database name | marketplace | No (default: marketplace) |
| DB_USER | Database user | postgres | No (default: postgres) |
| DB_PASSWORD | Database password | secretpass | Yes |
| JWT_SECRET | Access token secret | random-32-char-string | Yes |
| JWT_REFRESH_SECRET | Refresh token secret | random-32-char-string | Yes |

### Frontend Required Variables

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| NEXTAUTH_URL | Application URL | http://localhost:3000 | Yes |
| NEXTAUTH_SECRET | NextAuth secret | random-32-char-string | Yes |
| NEXT_PUBLIC_API_URL | Backend API URL | http://localhost:3001/api | Yes |

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure database exists: `createdb marketplace`
- Run migrations: `npm run migrate`

### Authentication Issues
- Clear browser cookies and localStorage
- Verify JWT secrets are set in both backend and frontend
- Check token expiry times
- Ensure backend and frontend are both running

### File Upload Issues
- Create `backend/uploads/` directory if it doesn't exist
- Check file permissions
- Verify file size is under 5MB
- Ensure file is an image format

## License

ISC
