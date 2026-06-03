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

**Tech:** Next.js 14, TypeScript, Tailwind CSS, Prisma, SQLite/PostgreSQL

### 2. Multi-Agent Booking System (`multi-agent-booking/`)

An AI-powered assistant that integrates with the booking system via its REST API:
- LangGraph-based multi-agent architecture
- Intent routing (booking, cancellation, rescheduling, Q&A)
- Voice/phone call support (Twilio)
- Gradio chat interface

**Tech:** Python, FastAPI, LangGraph, LangChain, OpenAI, Gradio

## Quick Start

### 1. Start the Booking System

```bash
cd salon-booking-system
npm install
npx prisma db push
npm run db:seed
npm run dev
```

### 2. Start the Multi-Agent System

```bash
cd multi-agent-booking/backend
pip install -r requirements.txt
cp .env.example .env  # Add your OPENAI_API_KEY
uvicorn app.main:app --reload --port 8000
```

### 3. Start the Chat Interface

```bash
cd multi-agent-booking/frontend
pip install -r requirements.txt
python app.py
```

## Key Design Decisions

- **Separation of Concerns** — Booking system works independently; AI layer is optional
- **API-First** — Multi-agent system never accesses the database directly
- **Scalability** — Each system can be deployed and scaled independently
- **Flexibility** — Additional integrations (mobile app, etc.) use the same API

## License

_TBD_
