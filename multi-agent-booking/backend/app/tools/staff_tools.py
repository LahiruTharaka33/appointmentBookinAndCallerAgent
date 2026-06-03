from langchain.tools import tool
from ..utils.api_client import api_client


@tool
async def get_staff() -> str:
    """Get all available staff members from the booking system."""
    try:
        result = await api_client.get_staff()
        if not result.get("success"):
            return "Failed to fetch staff."

        staff_list = result["data"]
        if not staff_list:
            return "No staff members available."

        output_lines = ["Available staff:"]
        for member in staff_list:
            spec = member.get("specialization") or "General"
            output_lines.append(
                f"- {member['name']} (ID: {member['id']}): {spec}"
            )
        return "\n".join(output_lines)
    except Exception as e:
        return f"Error fetching staff: {str(e)}"


@tool
async def get_staff_availability(staff_id: str, service_id: str, date: str) -> str:
    """Get a specific staff member's availability for a date.

    Args:
        staff_id: The ID of the staff member
        service_id: The ID of the service (needed to determine slot duration)
        date: The date to check (YYYY-MM-DD format)
    """
    try:
        result = await api_client.check_availability(service_id, date, staff_id)
        if not result.get("success"):
            return f"Failed to check availability: {result.get('error', 'Unknown error')}"

        availability_data = result["data"]
        if not availability_data:
            return f"No availability data for this staff member on {date}."

        staff_avail = availability_data[0]
        available_slots = [s for s in staff_avail["slots"] if s["available"]]

        if not available_slots:
            return f"{staff_avail['staffName']} has no available slots on {date}."

        times = [s["startTime"] for s in available_slots]
        return (
            f"{staff_avail['staffName']} available times on {date}: "
            f"{', '.join(times)}"
        )
    except Exception as e:
        return f"Error checking staff availability: {str(e)}"
