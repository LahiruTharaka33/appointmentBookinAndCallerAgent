import uuid
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .schemas.api import ChatRequest, ChatResponse, VoiceRequest, VoiceResponse
from .graph import get_compiled_graph
from .state import GraphState
from .utils.memory import get_or_create_session, get_history, add_message, get_booking_state, set_booking_state
from .utils.voice import speech_to_text, text_to_speech

app = FastAPI(
    title="Salon Booking Multi-Agent System",
    description="AI-powered appointment booking assistant using LangGraph",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

graph = get_compiled_graph()


@app.get("/")
async def root():
    return {"message": "Salon Booking Multi-Agent API", "status": "running"}


@app.get("/health")
async def health():
    return {"status": "healthy"}


@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Process a chat message through the multi-agent system."""
    session_id = get_or_create_session(request.session_id)
    add_message(session_id, "user", request.message)

    history = get_history(session_id)

    # Restore accumulated booking details from previous turns
    persisted_booking = get_booking_state(session_id)

    initial_state: GraphState = {
        "messages": history,
        "intent": "",
        "entities": {},
        "booking_details": persisted_booking,
        "customer_info": {},
        "available_slots": [],
        "current_node": "",
        "response": "",
        "needs_input": False,
        "session_id": session_id,
        "error": None,
    }

    try:
        result = await graph.ainvoke(initial_state)
        response_text = result.get("response", "I'm sorry, something went wrong.")
        add_message(session_id, "assistant", response_text)

        # Persist booking details for next turn
        set_booking_state(session_id, result.get("booking_details", {}))

        return ChatResponse(
            response=response_text,
            session_id=session_id,
            intent=result.get("intent"),
            needs_input=result.get("needs_input", False),
        )
    except Exception as e:
        import traceback
        traceback.print_exc()
        error_msg = "I'm experiencing some technical difficulties. Please try again."
        add_message(session_id, "assistant", error_msg)
        return ChatResponse(
            response=error_msg,
            session_id=session_id,
            needs_input=True,
        )


@app.post("/api/voice", response_model=VoiceResponse)
async def voice(request: VoiceRequest):
    """Process voice input through the multi-agent system."""
    session_id = get_or_create_session(request.session_id)

    # Convert speech to text if audio provided
    text = request.text
    if request.audio_url and not text:
        text = await speech_to_text(request.audio_url)
        if not text:
            return VoiceResponse(
                response_text="I couldn't understand what you said. Could you please repeat that?",
                session_id=session_id,
            )

    if not text:
        raise HTTPException(status_code=400, detail="No text or audio provided")

    # Process through chat pipeline
    chat_request = ChatRequest(message=text, session_id=session_id)
    chat_response = await chat(chat_request)

    # Convert response to speech
    audio_url = await text_to_speech(chat_response.response)

    return VoiceResponse(
        response_text=chat_response.response,
        audio_url=audio_url,
        session_id=session_id,
    )


@app.post("/api/call/webhook")
async def twilio_webhook():
    """Webhook endpoint for Twilio voice calls."""
    # Twilio integration placeholder
    return {
        "message": "Twilio webhook endpoint. Configure with Twilio for phone call support."
    }
