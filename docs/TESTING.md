# Testing

- `npm test` runs Vitest unit and integration tests.
- `npm run test:e2e` runs Playwright on mobile and desktop Chromium.
- `npm run lint` checks code quality.
- `npm run typecheck` checks strict TypeScript.
- `npm run build` verifies the production bundle.

Unit coverage includes product validation, cart totals, permissions and order transitions. Integration coverage includes server-recalculated demo checkout, stock rejection, Razorpay signatures and unconfigured shipping behavior.

Storefront E2E tests run without a database. Database-backed admin tests require `E2E_ADMIN_EMAIL`, `E2E_ADMIN_PASSWORD`, a migrated test database and `DATABASE_URL`.
