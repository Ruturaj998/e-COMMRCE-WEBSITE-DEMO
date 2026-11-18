# Deployment

## Requirements

- Node.js 20 or newer
- Managed PostgreSQL with TLS and backups
- A Node-compatible host such as Vercel, Railway or Render
- HTTPS domain and correctly scoped environment variables

## Process

1. Provision a staging PostgreSQL database.
2. Add the variables from `.env.example` through the host's secret manager.
3. Run `prisma migrate deploy` against staging.
4. Run the seed only for an approved demo or test environment.
5. Run `npm run build` and deploy the resulting Next.js application.
6. Verify storefront, authentication, admin authorization and checkout in staging.
7. Configure the final domain and update `NEXT_PUBLIC_SITE_URL` and `NEXTAUTH_URL`.
8. Submit the generated sitemap after launch.

GitHub Pages cannot host this full-stack version. No deployment or infrastructure change was performed during migration.
