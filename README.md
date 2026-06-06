# Abdullah Portfolio API

Express + MongoDB backend with JWT email/password auth.

## Setup

```bash
npm install
cp .env.example .env
```

Fill in `.env`:
- `MONGODB_URI`
- `JWT_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD` (for seed script)

Create the admin user in MongoDB:

```bash
npm run seed
```

Start the server:

```bash
npm run dev
```

## Auth routes

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Create admin account (admin email only, once) |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/me` | Current user (Bearer token) |

## Portfolio routes

| Method | Path | Auth |
|--------|------|------|
| GET | `/api/portfolio` | Public |
| PUT | `/api/portfolio/:section` | Admin JWT |
