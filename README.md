# Abdullah Portfolio API

Express + MongoDB backend with JWT email/password auth.

## Local setup

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
```

## Vercel deployment (server)

Set these **Environment Variables** in the Vercel server project:

| Variable | Example |
|----------|---------|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | long random secret |
| `ADMIN_EMAIL` | `abdu95873@gmail.com` |
| `CLIENT_URL` | `http://localhost:5173,https://abdullah-protfolio-client.vercel.app` |

After deploy, test: `https://your-server.vercel.app/health`

Seed admin on production DB (run locally with production `MONGODB_URI` in `.env`):

```bash
npm run seed
```

## Vercel deployment (client)

Set in the **client** Vercel project:

| Variable | Example |
|----------|---------|
| `VITE_API_URL` | `https://abdullah-protfolio-server.vercel.app` |
| `VITE_ADMIN_EMAIL` | same as `ADMIN_EMAIL` |
| `VITE_IMGBB_API_KEY` | your ImgBB key |

Redeploy after changing env vars.

## Routes

| Method | Path | Auth |
|--------|------|------|
| GET | `/health` | Public |
| POST | `/api/auth/register` | Public (admin email only) |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | JWT |
| GET | `/api/portfolio` | Public |
| PUT | `/api/portfolio/:section` | Admin JWT |
