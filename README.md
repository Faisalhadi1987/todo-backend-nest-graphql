# TODO Application Backend (NestJS + GraphQL + MongoDB)

Production-ready TODO backend implementing authentication (JWT access/refresh), RBAC (ADMIN/USER), GraphQL API with filtering/sorting + cursor pagination, and optional subscriptions.

## Tech
- NestJS 10, GraphQL (Apollo), Mongoose (MongoDB)
- JWT (access + refresh), bcrypt password hashing
- RBAC via `@Roles()` + `RolesGuard`
- Validation via `class-validator` + `class-transformer`
- CORS enabled, strict TypeScript
- Subscriptions (graphql-ws + PubSub) for todoAdded/Updated/Deleted

## Quick Start (Local)

1. **Clone & install**
```bash
npm install
cp .env.example .env
```

2. **Start Mongo**
```bash
docker compose up -d mongo
```

3. **Run the app**
```bash
npm run start:dev
# open http://localhost:3000/graphql
```

The first run bootstraps an **ADMIN** user from `.env` (`BOOTSTRAP_ADMIN_EMAIL` / `BOOTSTRAP_ADMIN_PASSWORD`).

### Docker (app + mongo)
```bash
docker compose up --build
# GraphQL at http://localhost:3000/graphql
```

## Environment
See `.env.example`. Change JWT secrets **before** deploying.

- `ADMIN_LOGIN_CODE` is required in `x-admin-code` header for `adminLogin`

## GraphQL Examples

**Register**
```graphql
mutation Register($input: RegisterInput!) {
  register(input: $input) {
    accessToken
    refreshToken
    expiresIn
    user { id email role firstName lastName }
  }
}
# vars
# { "input": { "email":"u1@example.com", "password":"StrongPass1", "firstName":"U1", "lastName":"Test" } }
```

**User Login**
```graphql
mutation($input: LoginInput!){
  userLogin(input:$input){
    accessToken
    refreshToken
    expiresIn
    user{ id email role }
  }
}
# vars
# { "input": { "email":"u1@example.com", "password":"StrongPass1", "rememberMe": true } }
```

**Admin Login** (send `x-admin-code` header)
```graphql
mutation($input: AdminLoginInput!){
  adminLogin(input:$input){
    accessToken
    refreshToken
    user{ id email role }
    expiresIn
  }
}
```

**Create Todo (Auth: Bearer <accessToken>)**
```graphql
mutation($input: CreateTodoInput!){
  createTodo(input:$input){
    id title isCompleted priority createdAt
  }
}
# vars
# {"input":{"title":"Finish challenge","priority":"HIGH"}}
```

**Query Todos (filter + sort + cursor)**
```graphql
query($filter: TodoFilter, $sort: TodoSort, $limit:Int){
  todos(filter:$filter, sort:$sort, limit:$limit){
    nodes{ id title createdAt priority isCompleted }
    totalCount
    hasNextPage
  }
}
# ex vars: { "filter":{"search":"Finish"}, "sort":{"field":"CREATED_AT","direction":"DESC"}, "limit":20 }
```

**Subscriptions (bonus)**
Use `graphql-ws` client and send `connectionParams` with `userId`.  
Topics: `todoAdded`, `todoUpdated`, `todoDeleted`.

## Security Notes
- Refresh token rotation: old refresh token is revoked on refresh
- Store **refresh tokens** in DB per user (`refreshTokens` array)
- Rate-limit and IP allowlist (add at gateway/front) recommended
- Use HTTPS in production

## Deployment
- Build: `npm run build`
- Start: `npm run start:prod`
- Configure `MONGO_URI` to Atlas or AWS Mongo
- Set strong `JWT_*_SECRET` values
- Put behind Nginx/ALB and enable TLS
- For AWS EC2: create Systemd service running `node dist/main.js`

## License
MIT

### Password Reset (demo)
Generate a reset token (dev only example):

```ts
// Node REPL (after building) or add a small script calling AuthService.createResetTokenForUserId(userId)
```

Use the token with:
```graphql
mutation Reset($token:String!, $new:String!){
  resetPassword(token:$token, newPassword:$new)
}
```
