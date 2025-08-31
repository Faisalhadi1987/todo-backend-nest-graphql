# Troubleshooting

## "JwtStrategy requires a secret or key"
- Ensure `.env` exists in project root
- `JWT_ACCESS_SECRET` is set (non-empty)

## "`uri` to openUri() is undefined"
- `MONGO_URI` missing → copy `.env.example` to `.env`
- Verify: `node -e "require('dotenv').config(); console.log(process.env.MONGO_URI)"`

## "No driver (HTTP) selected"
```bash
npm i @nestjs/platform-express@^10
```

## `cookie-parser` TypeError
- Use `import * as cookieParser from 'cookie-parser';`

## Duplicate identifier
- Don’t reuse the same name for a class field and a method.

## TS `createdAt` missing
- Declare timestamp fields on schema classes (type-only): `createdAt!: Date; updatedAt!: Date;`

## GraphQL "Variable $input was not provided"
- Supply JSON in Variables panel, or inline the `input: { ... }` object.
