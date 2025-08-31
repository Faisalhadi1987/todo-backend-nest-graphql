# Deployment

## Docker (app + local Mongo)
`docker-compose.yml` provides a `mongo` service.
```bash
docker compose up --build
```

## Docker (app only) + Atlas
- Remove `mongo` service from compose
- Ensure `app.environment` includes `MONGO_URI: ${MONGO_URI}`
- Host `.env` must define `MONGO_URI`

## Production tips
- Strong, unique JWT secrets
- Pin Node LTS in Dockerfile
- Restrict CORS
- HTTPS behind a reverse proxy
- Add rate limiting / logging
