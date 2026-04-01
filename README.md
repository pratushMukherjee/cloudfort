# CloudFort - Infrastructure Security Dashboard

Multi-cloud infrastructure security monitoring, dataset management, and alert aggregation platform. Built as a portfolio project demonstrating TypeScript, React, cloud security concepts, dataset management, cross-platform integrations, infrastructure security, and API engineering.

## Architecture

```
Browser
  |
  v
Next.js App Router (React 18 + TypeScript)
  |
  +--> Dashboard UI -----> /api/metrics -----> Service Layer --> Prisma --> SQLite
  |                                                |
  +--> Dataset Manager --> /api/datasets --------+
  |                                                |
  +--> Alert Aggregator -> /api/alerts -----------+
  |                                                |
  +--> Topology View   -> (client-side) ----------+
  |
  +--> /api/health
  +--> /api/reports
```

## Features

### Security Dashboard
- Overall security score card (0-100, color-coded)
- Metrics charts by category (compliance, vulnerability, access, network)
- Alert summary with counts by severity
- Compliance status across providers (AWS, Azure, GCP)
- Interactive recharts bar/line/pie charts

### Dataset Manager
- List all security rule datasets with search and filter
- Create new datasets with name, description, category, and tags
- View and edit rules within a dataset (table and JSON editor)
- Version tracking for each dataset
- Import/Export datasets as JSON files
- Tag management

### Alert Aggregator
- Real-time alert feed from multiple cloud providers (mock data)
- Filter by severity, provider, and status
- Alert detail view with metadata display
- Status management workflow (open -> investigating -> resolved)
- Cross-platform alert normalization

### Infrastructure Topology
- Tree/hierarchy view of infrastructure nodes
- Nodes colored by status (green=healthy, yellow=warning, red=critical)
- Group and filter by cloud provider
- Interactive node details on click

## API Endpoints

| Method | Endpoint        | Description                        |
|--------|-----------------|------------------------------------|
| GET    | /api/health     | Health check with database status   |
| GET    | /api/metrics    | Security metrics (filter: category, provider, limit) |
| GET    | /api/datasets   | List datasets (filter: category, status, search)     |
| POST   | /api/datasets   | Create new dataset                  |
| GET    | /api/alerts     | List alerts (filter: severity, provider, status)     |
| PATCH  | /api/alerts     | Update alert status                 |
| GET    | /api/reports    | List generated reports              |
| POST   | /api/reports    | Generate a security report          |

## Installation & Setup

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Create database and apply schema
npx prisma db push

# Seed the database with sample data
npm run db:seed

# Start development server
npm run dev
```

The application will be available at http://localhost:3000.

## Testing

```bash
# Run all tests
npx vitest run

# Run tests in watch mode
npx vitest

# Run with verbose output
npx vitest run --reporter=verbose
```

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **UI:** React 18 + Tailwind CSS
- **Charts:** recharts
- **Database:** Prisma ORM + SQLite
- **Testing:** Vitest
- **Runtime:** Node.js

## Project Structure

- `src/app/` - Next.js App Router pages and API routes
- `src/components/` - React components organized by feature
- `src/lib/` - Shared utilities, types, and service layer
- `src/lib/services/` - Business logic for metrics, datasets, alerts, reports
- `prisma/` - Database schema and seed script
- `tests/` - Vitest test files for utilities and API logic

## Key Design Decisions

- **Service Layer Pattern:** Business logic extracted into testable service functions, independent of HTTP request/response handling
- **SQLite:** Lightweight, zero-config database suitable for development and demonstration
- **Mock Data Fallback:** UI falls back to comprehensive mock data if the API is unavailable, ensuring the dashboard always renders
- **Server/Client Separation:** Server Components by default, "use client" only for interactive components (charts, filters, forms)
