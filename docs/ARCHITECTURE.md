# Architecture

Vastraangan is a Next.js modular monolith.

- `src/app` owns routes, route handlers and rendering boundaries.
- `src/components` contains shared UI, storefront and admin components.
- `src/features` contains domain types and deterministic business rules.
- `src/server/repositories` maps persistence data into storefront views.
- `src/server/services` owns transactional workflows such as order creation.
- `src/lib` owns database, auth, validation, security and integrations.
- `prisma` defines persistence, migrations and demo seed data.

Server Components render catalogue and admin data. Client Components are limited to interactive cart, checkout, forms, wishlist and navigation behavior.

## Checkout consistency

The browser sends variant IDs and quantities. The server reloads variants and prices, recalculates totals and reserves stock inside a serializable PostgreSQL transaction. Unique idempotency keys prevent duplicate orders.

## Offline store boundary

V1 manages online inventory separately. Physical-store sales require manual online adjustments. Shared physical and online stock can oversell until a POS or ERP integration is selected and designed.
