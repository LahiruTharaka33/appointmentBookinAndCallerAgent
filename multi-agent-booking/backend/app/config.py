import os
from dotenv import load_dotenv

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
BOOKING_API_URL = os.getenv("BOOKING_API_URL", "http://localhost:3000/api")
TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID", "")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN", "")
TWILIO_PHONE_NUMBER = os.getenv("TWILIO_PHONE_NUMBER", "")
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
