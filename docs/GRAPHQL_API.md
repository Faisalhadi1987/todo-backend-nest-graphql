# GraphQL API

## Types (simplified SDL)
```graphql
enum Role { USER ADMIN }
enum Priority { LOW MEDIUM HIGH }

type User { id: ID!, email: String!, firstName: String!, lastName: String!, role: Role!, isActive: Boolean!, createdAt: Date!, updatedAt: Date! }
type Todo { id: ID!, title: String!, description: String, isCompleted: Boolean!, priority: Priority!, dueDate: Date, userId: String!, createdAt: Date!, updatedAt: Date! }
type TodoStats { total: Int!, completed: Int!, pending: Int!, low: Int!, medium: Int!, high: Int! }

type UsersConnection { nodes: [User!]!, totalCount: Int!, hasNextPage: Boolean! }
type TodoConnection { nodes: [Todo!]!, totalCount: Int!, hasNextPage: Boolean! }

input RegisterInput { email: String!, password: String!, firstName: String!, lastName: String! }
input LoginInput { email: String!, password: String!, rememberMe: Boolean }
input AdminLoginInput { email: String!, password: String!, rememberMe: Boolean }
input CreateTodoInput { title: String!, description: String, priority: Priority!, dueDate: Date }
input UpdateTodoInput { title: String, description: String, priority: Priority, dueDate: Date }

enum TodoSortField { CREATED_AT DUE_DATE PRIORITY TITLE }
enum SortDirection { ASC DESC }
input TodoSort { field: TodoSortField!, direction: SortDirection! }
input TodoFilter { isCompleted: Boolean, priority: Priority, dueDateFrom: Date, dueDateTo: Date, search: String, after: String }

type AuthResponse { accessToken: String!, refreshToken: String!, user: User!, expiresIn: Int! }

type Query {
  me: User!
  users(limit: Int, offset: Int): UsersConnection!
  todos(filter: TodoFilter, sort: TodoSort, limit: Int, offset: Int): TodoConnection!
  todo(id: String!): Todo!
  todoStats: TodoStats!
}

type Mutation {
  register(input: RegisterInput!): AuthResponse!
  userLogin(input: LoginInput!): AuthResponse!
  adminLogin(input: AdminLoginInput!): AuthResponse!
  refreshToken(refreshToken: String!): AuthResponse!
  logout(refreshToken: String): Boolean!
  changePassword(oldPassword: String!, newPassword: String!): Boolean!
  resetPassword(token: String!, newPassword: String!): Boolean!
  createTodo(input: CreateTodoInput!): Todo!
  updateTodo(id: String!, input: UpdateTodoInput!): Todo!
  deleteTodo(id: String!): Boolean!
  toggleTodoComplete(id: String!): Todo!
}

type Subscription {
  todoAdded: Todo!
  todoUpdated: Todo!
  todoDeleted: String!
}
```
