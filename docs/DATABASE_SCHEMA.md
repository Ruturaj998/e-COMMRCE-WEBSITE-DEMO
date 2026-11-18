# Database Schema

The normalized Prisma schema includes:

- Identity: `User`, `Account`, `Session`, `VerificationToken`, `Address`
- Catalogue: `Category`, `Collection`, `Product`, `ProductImage`, `ProductVariant`, `ProductCollection`
- Stock: `Inventory`, `InventoryAdjustment`
- Shopping: `Cart`, `CartItem`, `WishlistItem`, `Coupon`
- Orders: `Order`, `OrderItem`, `Payment`, `Shipment`
- Configuration: `StoreSettings`

Money uses PostgreSQL decimal columns. SKUs, order numbers, provider IDs and idempotency keys are unique. Foreign keys use explicit cascade, restrict or set-null behavior based on record ownership.

Apply the baseline migration with `npm run prisma:migrate`. Never run a destructive migration against production without reviewing the generated SQL and taking a verified backup.
