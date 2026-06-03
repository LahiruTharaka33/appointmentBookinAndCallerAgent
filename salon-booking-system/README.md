# Salon Booking System

A standalone Next.js appointment booking system with a REST API, public booking interface, and admin dashboard.

## Features

- **Public Booking Page** — Multi-step booking flow (service → staff → date/time → customer info → confirmation)
- **Admin Dashboard** — Overview stats, appointment management, services CRUD, staff CRUD
- **REST API** — Full API for appointments, services, staff, availability, and customers
- **SQLite Database** — Prisma ORM with SQLite for local development (Postgres-compatible schema)

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM
- SQLite (local) / PostgreSQL (production)
- date-fns
- Zod (validation)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
cd salon-booking-system
npm install
```

### Database Setup

```bash
# Push schema to database
npx prisma db push

# Seed with sample data
npm run db:seed
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/            # REST API routes
│   │   ├── appointments/
│   │   ├── availability/
│   │   ├── customers/
│   │   ├── services/
│   │   └── staff/
│   ├── booking/        # Public booking page
│   ├── dashboard/      # Admin dashboard
│   ├── layout.tsx
│   └── page.tsx        # Home page
├── components/
│   ├── booking/        # Booking flow components
│   ├── dashboard/      # Dashboard components
│   └── ui/             # Reusable UI components
├── lib/
│   ├── db.ts           # Prisma client
│   └── utils.ts        # Utility functions
└── types/              # TypeScript types
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/services` | List all active services |
| POST | `/api/services` | Create a service |
| GET | `/api/staff` | List all active staff |
| POST | `/api/staff` | Create a staff member |
| GET | `/api/customers?phone=...` | Get customer by phone |
| POST | `/api/customers` | Create/get customer |
| GET | `/api/availability?service_id=...&date=...` | Get available slots |
| GET | `/api/appointments` | List appointments (filterable) |
| POST | `/api/appointments` | Create appointment |
| GET | `/api/appointments/:id` | Get appointment by ID |
| PUT | `/api/appointments/:id` | Update/reschedule appointment |
| DELETE | `/api/appointments/:id` | Cancel appointment |

## Environment Variables

```env
DATABASE_URL="file:./dev.db"          # SQLite for local dev
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

For PostgreSQL in production:
```env
DATABASE_URL="postgresql://user:password@host:5432/salon_db"
```

## Database Schema

The system uses these models:
- **Service** — salon services with name, duration, price, category
- **Staff** — staff members with working hours (JSON)
- **Customer** — customers identified by phone number
- **Appointment** — bookings linking customer, staff, and service
- **Availability** — time slot availability tracking
