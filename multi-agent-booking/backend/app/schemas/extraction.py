from pydantic import BaseModel, Field
from typing import Optional


class IntentClassification(BaseModel):
    intent: str = Field(
        description="The user's intent: 'booking', 'cancellation', 'rescheduling', 'qa', 'unknown'"
    )
    confidence: float = Field(description="Confidence score between 0 and 1")


class BookingEntities(BaseModel):
    service: Optional[str] = Field(None, description="The requested service name")
    date: Optional[str] = Field(None, description="The requested date (YYYY-MM-DD)")
    time: Optional[str] = Field(None, description="The requested time (HH:MM)")
    stylist: Optional[str] = Field(None, description="The preferred stylist name")
    customer_name: Optional[str] = Field(None, description="Customer's name")
    customer_phone: Optional[str] = Field(None, description="Customer's phone number")
    customer_email: Optional[str] = Field(None, description="Customer's email")


class CancellationEntities(BaseModel):
    appointment_id: Optional[str] = Field(None, description="The appointment ID to cancel")
    customer_phone: Optional[str] = Field(None, description="Customer's phone for lookup")
    reason: Optional[str] = Field(None, description="Reason for cancellation")


class ReschedulingEntities(BaseModel):
    appointment_id: Optional[str] = Field(None, description="The appointment ID to reschedule")
    customer_phone: Optional[str] = Field(None, description="Customer's phone for lookup")
    new_date: Optional[str] = Field(None, description="The new date (YYYY-MM-DD)")
    new_time: Optional[str] = Field(None, description="The new time (HH:MM)")
