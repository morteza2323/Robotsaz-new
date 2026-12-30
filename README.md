# ForgeWorks Industrial Website

A responsive Next.js + TypeScript website for an industrial fabrication and 3D-printing company.

## Run locally

```powershell
Copy-Item .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

Add the PostgreSQL connection string as `DATABASE_URL` in `.env.local`. Replace `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `JWT_SECRET` with strong production values before deploying.

## Arvan Cloud image uploads

The administrator selects one JPG, PNG, WebP, or AVIF image (up to 8 MB) in the project form. The browser sends it to the protected upload endpoint; that endpoint uploads it to Arvan Cloud Object Storage and returns the public object URL for the project. Images are not written to the application server.

Add these values to `.env.local` before using uploads:

```env
ARVAN_ACCESS_KEY=...
ARVAN_SECRET_KEY=...
ARVAN_BUCKET=your-bucket-name
ARVAN_ENDPOINT=https://your-s3-endpoint.example
ARVAN_REGION=your-region
ARVAN_PUBLIC_BASE_URL=https://your-public-media-host.example
```

Make sure the bucket permits public reads for uploaded project images. The access key and secret must remain server-only and should never have a `NEXT_PUBLIC_` prefix.

## Included

- Responsive industrial-themed home, about, contact, project directory, project detail, login, dashboard, and 404 pages.
- Separate searchable industrial and 3D-printing project catalogues.
- Animated cards and reveals with Framer Motion.
- JWT, HttpOnly-cookie admin login with basic login/contact rate limiting.
- Secure admin CRUD API for project management.
- React Hook Form and Zod validation on client and API routes.
- Toast feedback for sign-in, project changes, and contact enquiries.

## Data and deployment notes

Projects, customer contact details, request descriptions, attachment metadata, and four-digit order numbers are stored exclusively in PostgreSQL. Uploaded files remain in private object storage; only their metadata and storage keys are stored in PostgreSQL. Database-backed pages query PostgreSQL at request time and do not use JSON snapshots or migration fallbacks.

### Contact enquiries (required migration)

Before deploying the contact form update, run the additive migration `db/migrations/001_contact_enquiries.sql` against the same PostgreSQL database used by `DATABASE_URL`. It creates a new contact enquiries table and index without changing projects or custom part requests. It is safe to run again if already applied.

Use the database console to run the SQL, or from the project root with `DATABASE_URL` configured in your environment:

```bash
node scripts/migrate-contact-enquiries.mjs
```

If your development database connection is in `.env.local`, Node.js 20.6 or newer can load it with `node --env-file=.env.local scripts/migrate-contact-enquiries.mjs`. Keep the connection string private, ensure it points to the intended database, and run production migrations against the production database before deploying.

`/api/contact` validates and rate-limits submissions, saves them to PostgreSQL, and reports success only after insertion succeeds. The existing authenticated `/dashboard` shows the newest contact enquiries, paginated and with email reply links. Enquiries are stored in the database; no automatic email notification is sent. Check the dashboard regularly. No historical enquiries can be recovered from the former placeholder endpoint.
