from langchain.tools import tool
from ..utils.api_client import api_client


@tool
async def check_availability(
    service_id: str, date: str, staff_id: str | None = None
) -> str:
    """Check available time slots for a service on a given date.

    Args:
        service_id: The ID of the service
        date: The date to check (YYYY-MM-DD format)
        staff_id: Optional staff member ID to filter by
    """
    try:
        result = await api_client.check_availability(service_id, date, staff_id)
        if not result.get("success"):
            return f"Failed to check availability: {result.get('error', 'Unknown error')}"

        availability_data = result["data"]
        if not availability_data:
            return f"No availability found for the selected date ({date})."

        output_lines = [f"Available slots for {date}:"]
        for staff_avail in availability_data:
            available_slots = [
                s for s in staff_avail["slots"] if s["available"]
            ]
            if available_slots:
                output_lines.append(
                    f"\n{staff_avail['staffName']} (ID: {staff_avail['staffId']}):"
                )
                times = [s["startTime"] for s in available_slots]
                output_lines.append(f"  Times: {', '.join(times)}")

        if len(output_lines) == 1:
            return f"No available slots on {date}."

        return "\n".join(output_lines)
    except Exception as e:
        return f"Error checking availability: {str(e)}"
