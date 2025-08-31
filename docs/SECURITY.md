# Security

## Secrets
- Unique, long JWT secrets; rotate periodically
- Never commit real secrets

## Auth model
- Access tokens: short TTL (default 15m)
- Refresh tokens: stored per-user and rotated
- Reset tokens: separate secret and TTL

## Admin login
- Requires `x-admin-code` header

## Hardening
- Rate limit auth endpoints
- Audit admin actions
- Strict CORS in production
