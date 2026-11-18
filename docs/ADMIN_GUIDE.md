# Admin Guide

1. Configure PostgreSQL, `NEXTAUTH_SECRET` and `NEXTAUTH_URL`.
2. Apply migrations and seed the demo database.
3. Sign in at `/login` with the demo administrator.
4. Open `/admin` for database-derived metrics.
5. Use Products to add, edit or archive catalogue entries.
6. Use Orders to apply valid fulfilment transitions.
7. Use Customers to view minimal customer and order-count information.
8. Use Settings to manage store contact and shipping thresholds.

`STAFF` can manage routine catalogue and order work. `ADMIN` and `SUPER_ADMIN` can change store settings. Customer accounts cannot access admin routes.

Product image upload storage is not configured. V1 accepts trusted public image paths. Add managed object storage before enabling staff uploads.
