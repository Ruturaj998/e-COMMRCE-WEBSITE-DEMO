# API Documentation

## Public and customer routes

- `POST /api/auth/register` creates a customer after Zod validation, rate limiting and bcrypt hashing.
- `GET|POST /api/auth/[...nextauth]` manages Auth.js sessions.
- `POST /api/checkout` validates address and cart input, recalculates prices and creates an idempotent order.
- `POST /api/orders/track` returns minimal status data when order number and email match.

## Protected admin routes

- `POST /api/admin/products` creates a product with its first variant and inventory row.
- `PATCH /api/admin/products/:id` updates product fields.
- `DELETE /api/admin/products/:id` archives the product instead of deleting order history.
- `PATCH /api/admin/orders/:id` enforces allowed order status transitions.
- `PATCH /api/admin/settings` updates operational store settings for authorised roles.

All JSON mutations validate input. Admin routes verify sessions and roles on the server. API errors avoid returning stack traces or secrets.
