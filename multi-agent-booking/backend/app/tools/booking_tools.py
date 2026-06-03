from langchain.tools import tool
from ..utils.api_client import api_client


@tool
async def create_appointment(
    service_id: str,
    staff_id: str,
    customer_id: str,
    appointment_date_time: str,
) -> str:
    """Create a new appointment via the booking system API.

    Args:
        service_id: The ID of the service
        staff_id: The ID of the staff member
        customer_id: The ID of the customer
        appointment_date_time: ISO datetime string for the appointment
    """
    try:
        result = await api_client.create_appointment(
            {
                "serviceId": service_id,
                "staffId": staff_id,
                "customerId": customer_id,
                "appointmentDateTime": appointment_date_time,
            }
        )
        if result.get("success"):
            apt = result["data"]
            return (
                f"Appointment booked successfully! "
                f"ID: {apt['id']}, "
                f"Date: {apt['appointmentDateTime']}"
            )
        return f"Failed to book appointment: {result.get('error', 'Unknown error')}"
    except Exception as e:
        return f"Error creating appointment: {str(e)}"


@tool
async def cancel_appointment(appointment_id: str) -> str:
    """Cancel an existing appointment via the booking system API.

    Args:
        appointment_id: The ID of the appointment to cancel
    """
    try:
        result = await api_client.cancel_appointment(appointment_id)
        if result.get("success"):
            return f"Appointment {appointment_id} has been cancelled successfully."
        return f"Failed to cancel appointment: {result.get('error', 'Unknown error')}"
    except Exception as e:
        return f"Error cancelling appointment: {str(e)}"


@tool
async def reschedule_appointment(
    appointment_id: str, new_date_time: str
) -> str:
    """Reschedule an existing appointment to a new date/time.

    Args:
        appointment_id: The ID of the appointment to reschedule
        new_date_time: The new ISO datetime string
    """
    try:
        result = await api_client.reschedule_appointment(
            appointment_id, new_date_time
        )
        if result.get("success"):
            apt = result["data"]
            return (
                f"Appointment rescheduled successfully! "
                f"New date: {apt['appointmentDateTime']}"
            )
        return f"Failed to reschedule: {result.get('error', 'Unknown error')}"
    except Exception as e:
        return f"Error rescheduling appointment: {str(e)}"
