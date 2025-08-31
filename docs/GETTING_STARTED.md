# Getting Started

## 1) Requirements
- Node 18+ (Node 20+ tested)
- npm
- MongoDB (local Docker or MongoDB Atlas)

## 2) Install
```bash
npm install
cp .env.example .env
```

## 3) Choose your database

### Local Mongo (Docker)
```bash
docker compose up -d mongo
```
Ensure `.env` contains:
```
MONGO_URI=mongodb://localhost:27017/todo_backend
```

### MongoDB Atlas
1. Create cluster + DB user + allow your IP.
2. Set `.env`:
   ```
   MONGO_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxx.mongodb.net/todo_backend?retryWrites=true&w=majority
   ```

## 4) Run
```bash
npm run start:dev
# GraphQL IDE: http://localhost:3000/graphql
```

## 5) First admin
On first boot, service auto-creates an admin:
```
admin@example.com / Admin1234
```
Admin login requires header:
```
x-admin-code: letmein
```

