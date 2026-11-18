# Vastraangan Commerce

A production-oriented full-stack ecommerce application for an Indian clothing brand with a premium storefront, customer accounts, database-backed ordering and a protected administration dashboard.

The original HTML/CSS/JavaScript website remains intact in `legacy-static/`. Its brand palette, typography, product catalogue, artwork and customer-facing structure were migrated into the new application.

## Stack

- Next.js 15.5 App Router, React 19 and strict TypeScript
- Tailwind CSS with local shadcn-style UI components
- PostgreSQL and Prisma 6
- Auth.js through `next-auth` credentials sessions
- Zod, React Hook Form and Lucide icons
- Vitest and Playwright

## Local setup

1. Install Node.js 20 or newer and PostgreSQL.
2. Copy `.env.example` to `.env.local` and replace every placeholder.
3. Install dependencies with `npm install`.
4. Generate Prisma Client with `npm run prisma:generate`.
5. Apply migrations with `npm run prisma:migrate`.
6. Seed demo data with `npm run prisma:seed`.
7. Start the app with `npm run dev`.
8. Open `http://localhost:3000`.

## Demo administrator

The seed creates a clearly labelled demo account.

- Email: `admin@vastraangan.demo`
- Default password: `VastraanganDemo!2026`

Set `DEMO_ADMIN_PASSWORD` before seeding to override it. Remove or rotate this account before production.

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

Playwright browsers can be installed with `npx playwright install chromium`.

## Demo mode

Without `DATABASE_URL`, the storefront uses the preserved 12-product demo catalogue. Cart and checkout remain demonstrable, but orders are not persisted, payment is never marked successful and shipping is never created. Authentication and administration require PostgreSQL.

Razorpay and shipping providers are **NOT CONFIGURED**. No live credentials are included.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Original audit](docs/AUDIT.md)
- [Migration plan and result](docs/MIGRATION_PLAN.md)
- [Database schema](docs/DATABASE_SCHEMA.md)
- [API documentation](docs/API_DOCUMENTATION.md)
- [Admin guide](docs/ADMIN_GUIDE.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Testing](docs/TESTING.md)
- [Security](docs/SECURITY.md)
- [Demo guide](docs/DEMO_GUIDE.md)
- [Production readiness](docs/PRODUCTION_READINESS.md)

## Hosting change

The migrated application needs a Node.js-capable host and PostgreSQL. GitHub remains suitable for source control, but GitHub Pages cannot run the server-side application.
