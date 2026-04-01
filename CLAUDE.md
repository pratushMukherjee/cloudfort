# CLAUDE.md - CloudFort

## Project Description

CloudFort is a multi-cloud infrastructure security monitoring platform. It aggregates security metrics, manages rule datasets, normalizes alerts from AWS/Azure/GCP, and visualizes infrastructure topology.

## How to Run

```bash
npm run dev
```

Runs the Next.js development server at http://localhost:3000.

## How to Test

```bash
npx vitest run
```

Tests cover utility functions, API logic, data filtering, validation, and component business logic. All tests run in Node environment (no DOM mocking required).

## Database Commands

```bash
# Generate Prisma client after schema changes
npx prisma generate

# Push schema to database (create/update tables)
npx prisma db push

# Seed database with sample data
npm run db:seed

# Open Prisma Studio (visual DB editor)
npx prisma studio
```

## Environment Variables

The database URL is configured in `prisma/schema.prisma` via the `DATABASE_URL` environment variable. Default: `file:./dev.db`

Create a `.env` file if needed:
```
DATABASE_URL="file:./dev.db"
```

## Key Decisions

- **Vitest over Jest:** Faster, native TypeScript support, better ESM compatibility
- **SQLite over PostgreSQL:** Zero-config, file-based, ideal for local development
- **Service layer pattern:** Business logic in `src/lib/services/` is testable without HTTP mocking
- **Mock data fallback:** UI components use mock data from `src/lib/mock-data.ts` when API is unavailable
- **Node test environment:** Tests focus on business logic rather than DOM rendering to avoid complex jsdom setup
