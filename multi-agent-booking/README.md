# Multi-Agent Booking System

AI-powered appointment booking assistant using LangGraph multi-agent architecture. Integrates with the salon-booking-system Next.js API.

## Architecture

The system uses a LangGraph StateGraph with the following agents:

- **Router Agent** — classifies user intent (booking, cancellation, rescheduling, QA)
- **QA Agent** — answers questions about services, pricing, staff
- **Booking Agent** — extracts booking entities from conversation
- **Slot Filling Agent** — collects missing required information
- **Availability Agent** — checks available time slots via the booking API
- **Booking Execution Agent** — creates the appointment
- **Cancellation Agent** — handles appointment cancellations
- **Rescheduling Agent** — handles appointment rescheduling
- **Voice Agent** — processes voice input/output for phone calls

## Setup

### Prerequisites

- Python 3.11+
- The salon-booking-system running at `http://localhost:3000`
- OpenAI API key

### Backend

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys

uvicorn app.main:app --reload --port 8000
```

### Frontend (Gradio)

```bash
cd frontend
pip install -r requirements.txt

# Set the agent API URL
export AGENT_API_URL=http://localhost:8000

python app.py
```

The Gradio interface will be available at `http://localhost:7860`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/health` | Health status |
| POST | `/api/chat` | Chat with the agent |
| POST | `/api/voice` | Voice interaction |
| POST | `/api/call/webhook` | Twilio webhook |

### Chat Request

```json
{
  "message": "I'd like to book a haircut for tomorrow",
  "session_id": "optional-session-id"
}
```

### Chat Response

```json
{
  "response": "I'd be happy to help you book a haircut! ...",
  "session_id": "uuid",
  "intent": "booking",
  "needs_input": true
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key | Yes |
| `BOOKING_API_URL` | Next.js API URL | Yes (default: `http://localhost:3000/api`) |
| `OPENAI_MODEL` | Model to use | No (default: `gpt-4o-mini`) |
| `TWILIO_ACCOUNT_SID` | Twilio account SID | No (for phone calls) |
| `TWILIO_AUTH_TOKEN` | Twilio auth token | No (for phone calls) |
| `TWILIO_PHONE_NUMBER` | Twilio phone number | No (for phone calls) |
| `REDIS_URL` | Redis URL for sessions | No (default: in-memory) |
