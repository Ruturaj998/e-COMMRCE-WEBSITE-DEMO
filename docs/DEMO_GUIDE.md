# Demo Guide

The storefront works without PostgreSQL using the preserved 12-product catalogue.

- Products, search, filters, variants, cart and wishlist work.
- Checkout recalculates totals on the server and returns a `DEMO-` order number.
- No order is persisted without PostgreSQL.
- No payment is collected or marked successful.
- No shipment, rate or tracking number is fabricated.
- Authentication and administration require a database.

For a full database demo, configure PostgreSQL, migrate, seed and use the demo administrator described in the README. All seed products and admin identity are explicitly demo data.
