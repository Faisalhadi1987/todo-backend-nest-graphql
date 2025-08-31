# Architecture

## Modules
- **auth/** – JWT, resolvers, DTOs, strategies
- **users/** – user schema/model, admin queries
- **todos/** – todo schema/model, business logic
- **pubsub/** – GraphQL PubSub provider (global)
- **common/** – guards, decorators, cursor helpers

## Dependency graph
```mermaid
flowchart LR
  App[AppModule]
  Auth[AuthModule]
  Users[UsersModule]
  Todos[TodosModule]
  PubSub[PubsubModule]
  Mongoose[(MongoDB/Mongoose)]

  App --> Auth
  App --> Users
  App --> Todos
  App --> PubSub
  Auth --> Users
  Users --> Mongoose
  Todos --> Mongoose
  Todos --> PubSub
```

## Request lifecycle (GraphQL)
1. Client → GraphQL → context extracts headers
2. `GqlAuthGuard` → JWT strategy validates token
3. Resolver → Service
4. Service → Mongoose → MongoDB
5. Response mapped to GraphQL types
6. Mutations publish via `PubSub` → subscriptions notify
