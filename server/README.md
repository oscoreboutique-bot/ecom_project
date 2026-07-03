Labootik server (minimal)

Steps to run locally:

1. Copy `.env.example` to `.env` and set `DATABASE_URL` to your Postgres instance.

2. Install dependencies and start the server:

```bash
cd server
npm install
# seed admin user (reads ADMIN_EMAIL/ADMIN_PASSWORD from env)
npm run seed-admin
# then start
npm start
```

The server listens on `PORT` (default 4000) and exposes `POST /admin/login`.

Security notes:
- In production you should return a signed JWT and use HTTPS.
- Store secrets in a secure vault.
