# Security

- Passwords use bcrypt with cost 12.
- Sessions use signed, HTTP-only Auth.js cookies. Tokens are never stored in localStorage.
- Middleware requires authentication and admin layouts enforce roles server-side.
- Route handlers repeat authorization checks before mutation.
- Zod validates user-controlled input.
- Checkout loads authoritative prices and inventory from the server.
- Serializable transactions and idempotency keys protect order consistency.
- Razorpay webhook verification uses HMAC and timing-safe comparison.
- Security headers disable framing, MIME sniffing and unnecessary device permissions.
- Sensitive operations have an in-process rate limit.

## Known limitations

The rate limiter is process-local and must be replaced with Redis or a managed distributed limiter for horizontally scaled production. CSRF-sensitive mutations rely on same-site session cookies and JSON routes; add explicit origin validation at the edge before broad production exposure. Password reset needs an approved email provider. File uploads need protected object storage and validation. Structured logging and monitoring need a selected provider.
