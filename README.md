# Appointment Booking & Caller Agent

An appointment booking system with a multi-agent AI caller assistant.

## Architecture

This project consists of two independent systems that communicate via REST API:

```
appointmentBookinAndCallerAgent/
├── salon-booking-system/       # Next.js Appointment Booking System (standalone)
└── multi-agent-booking/        # Multi-Agent AI System (integrates via API)
```

### 1. Salon Booking System (`salon-booking-system/`)

A standalone Next.js application providing:
- Public booking interface (multi-step wizard)
- Admin dashboard (appointments, services, staff management)
- REST API for all CRUD operations

**Tech:** Next.js 14, TypeScript, Tailwind CSS, Prisma, PostgreSQL (Neon)

### 2. Multi-Agent Booking System (`multi-agent-booking/`)

An AI-powered assistant that integrates with the booking system via its REST API:
- LangGraph-based multi-agent architecture
- Intent routing (booking, cancellation, rescheduling, Q&A)
- Voice/phone call support (Twilio)
- Gradio chat interface

**Tech:** Python, FastAPI, LangGraph, LangChain, OpenAI, Gradio

---

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 9+
- **Python** 3.10+
- **pip** (Python package manager)
- **Git**
- **PostgreSQL database** (we use [Neon](https://neon.tech) — free tier works)
- **OpenAI API key** (for the multi-agent system)

---

## Step-by-Step Local Setup Guide

### Step 1: Clone the Repository

```bash
git clone https://github.com/LahiruTharaka33/appointmentBookinAndCallerAgent.git
cd appointmentBookinAndCallerAgent
git checkout initial-setup
```

### Step 2: Set Up the Salon Booking System (Next.js)

```bash
cd salon-booking-system
```

#### 2a. Install dependencies

```bash
npm install
```

#### 2b. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and set your Neon PostgreSQL connection string:

```env
DATABASE_URL="postgresql://YOUR_USER:YOUR_PASSWORD@YOUR_HOST.neon.tech/neondb?sslmode=require"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

> **How to get a Neon database URL:**
> 1. Sign up at https://neon.tech (free)
> 2. Create a new project
> 3. Copy the connection string from the dashboard

#### 2c. Push the database schema & seed data

```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

This creates all tables (Service, Staff, Customer, Appointment, Availability) and inserts sample data:
- **8 services**: Men's Haircut ($35), Women's Haircut ($65), Hair Coloring ($150), etc.
- **3 staff**: Sarah Johnson, Mike Chen, Emma Williams
- **Sample customers**: Test User, John Doe, Alice Brown, etc.

#### 2d. Start the Next.js server

```bash
npm run dev
```

The booking system is now running at **http://localhost:3000**

- **Home page**: http://localhost:3000
- **Booking wizard**: http://localhost:3000/booking
- **Admin dashboard**: http://localhost:3000/dashboard
- **API**: http://localhost:3000/api/services, `/api/staff`, `/api/appointments`, etc.

#### 2e. Verify it works

```bash
curl http://localhost:3000/api/services | python3 -m json.tool
```

You should see 8 services with names, prices, and durations.

---

### Step 3: Set Up the Multi-Agent System (Python/FastAPI)

> **Note:** Keep the Next.js server running in a separate terminal. The multi-agent system calls it via REST API.

```bash
cd multi-agent-booking/backend
```

#### 3a. Install Python dependencies

```bash
pip install -r requirements.txt
```

#### 3b. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-proj-YOUR_KEY_HERE
BOOKING_API_URL=http://localhost:3000/api
```

> **How to get an OpenAI API key:**
> 1. Go to https://platform.openai.com/api-keys
> 2. Create a new API key
> 3. Make sure you have billing/credits set up at https://platform.openai.com/settings/organization/billing/overview

#### 3c. Start the FastAPI server

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

The multi-agent backend is now running at **http://localhost:8000**

#### 3d. Verify it works

```bash
curl http://localhost:8000/health
# Should return: {"status": "healthy"}
```

Test a chat message:

```bash
curl -s -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What services do you offer?"}' | python3 -m json.tool
```

You should see a response listing all salon services with prices.

---

### Step 4: Start the Gradio Chat Interface (Optional)

```bash
cd multi-agent-booking/frontend
```

#### 4a. Install dependencies

```bash
pip install -r requirements.txt
```

#### 4b. Start the Gradio app

```bash
AGENT_API_URL=http://localhost:8000 python app.py
```

The chat interface is now running at **http://localhost:7860**

---

## All Services Running

Once all three are started, you'll have:

| Service | URL | Description |
|---------|-----|-------------|
| Next.js Booking System | http://localhost:3000 | Booking wizard + Admin dashboard |
| FastAPI Multi-Agent | http://localhost:8000 | AI chat/voice backend |
| Gradio Chat UI | http://localhost:7860 | Chat interface for the AI agent |

---

## What You Can Do

### Via the Booking System (localhost:3000)
- Browse and book appointments through the wizard
- Manage appointments, services, and staff from the dashboard

### Via the Chat Agent (localhost:7860 or API)
- **Book**: "I want to book a men's haircut with Mike Chen at 10am tomorrow"
- **Cancel**: "Cancel my appointment, my phone is 555-0199"
- **Reschedule**: "Reschedule my appointment to next Friday at 2pm"
- **Ask questions**: "What services do you offer?", "Who are your stylists?"

---

## Environment Variables Reference

### `salon-booking-system/.env`

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string (Neon) |
| `NEXT_PUBLIC_APP_URL` | No | Base URL (default: `http://localhost:3000`) |

### `multi-agent-booking/backend/.env`

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Yes | OpenAI API key (gpt-4o-mini) |
| `BOOKING_API_URL` | No | Next.js API URL (default: `http://localhost:3000/api`) |
| `TWILIO_ACCOUNT_SID` | No | For voice/phone integration |
| `TWILIO_AUTH_TOKEN` | No | For voice/phone integration |
| `TWILIO_PHONE_NUMBER` | No | For voice/phone integration |
| `REDIS_URL` | No | For persistent memory (falls back to in-memory) |

---

## Troubleshooting

### "Cannot connect to database"
- Verify your `DATABASE_URL` in `salon-booking-system/.env`
- Make sure the Neon project is active (free tier may pause after inactivity)
- Run `npx prisma db push` again if tables are missing

### "OpenAI quota exceeded"
- Check billing at https://platform.openai.com/settings/organization/billing/overview
- Add credits or use a different API key

### "Error connecting to the agent" in Gradio
- Make sure the FastAPI server is running on port 8000
- Make sure the Next.js server is running on port 3000

### Gradio version issues
- The app is compatible with Gradio 5.x and 6.x
- If you see errors about `type` parameter, upgrade to the latest Gradio: `pip install --upgrade gradio`

---

## Key Design Decisions

- **Separation of Concerns** — Booking system works independently; AI layer is optional
- **API-First** — Multi-agent system never accesses the database directly
- **PostgreSQL (Neon)** — Cloud-hosted database, no local DB setup required
- **Scalability** — Each system can be deployed and scaled independently
- **Flexibility** — Additional integrations (mobile app, etc.) use the same API

## License

_TBD_
