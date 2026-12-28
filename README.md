# ماه‌نگار / MahNegar

Bilingual menstrual cycle and wellness companion. Persian is the default language, English is available without a page reload, and stored dates stay in ISO format.

## Local development

```bash
npm install
npm run dev
```

Without `DATABASE_URL`, the app stores data in a local PGlite database at `.data/mahnegar`.

Copy `.env.example` to `.env.local` and set `AUTH_SECRET` to a long random string.

## Free production deploy

1. Create a free [Neon](https://neon.tech) Postgres database and copy its connection string.
2. Import this repository into [Vercel](https://vercel.com).
3. Set these environment variables:

```
DATABASE_URL=postgresql://...
AUTH_SECRET=a-long-random-secret
AUTH_TRUST_HOST=true
```

4. Deploy. The first request creates the tables if they do not exist.

There is no password-reset email in this version. Reminders work inside the app and through the browser notification permission.

## Branches

Feature branches stay on GitHub after they are merged into `main`.
