"""Voice utilities for speech-to-text and text-to-speech."""

from openai import AsyncOpenAI
from ..config import OPENAI_API_KEY


async def speech_to_text(audio_url: str) -> str:
    """Convert audio to text using OpenAI Whisper API."""
    client = AsyncOpenAI(api_key=OPENAI_API_KEY)
    # In production, download the audio file and pass it to the API
    # For now, return a placeholder
    return ""


async def text_to_speech(text: str) -> str | None:
    """Convert text to speech using OpenAI TTS API."""
    if not OPENAI_API_KEY:
        return None
    # In production, generate audio and return URL
    # For now, return None (text-only mode)
    return None
