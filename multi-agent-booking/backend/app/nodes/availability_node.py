import re
from ..state import GraphState
from ..tools.availability_tools import check_availability
from ..tools.service_tools import get_services
from ..tools.staff_tools import get_staff
from ..utils.llm import get_llm


def _normalize(name: str) -> str:
    """Normalize a service name for fuzzy matching (lowercase, strip punctuation)."""
    return re.sub(r"[^a-z0-9 ]", "", name.lower()).strip()


def _find_service_id(services_result: str, service_name: str) -> str | None:
    """Find a service ID by fuzzy name match."""
    if "ID:" not in services_result:
        return None
    norm_query = _normalize(service_name)
    for line in services_result.split("\n"):
        if "ID:" not in line:
            continue
        norm_line = _normalize(line)
        if norm_query in norm_line:
            start = line.index("ID:") + 4
            end = line.index(")", start)
            return line[start:end]
    return None


def _find_staff_id(staff_result: str, stylist_name: str) -> str | None:
    """Find a staff ID by name match."""
    if not stylist_name or "ID:" not in staff_result:
        return None
    norm_query = _normalize(stylist_name)
    for line in staff_result.split("\n"):
        if "ID:" not in line:
            continue
        norm_line = _normalize(line)
        if norm_query in norm_line:
            start = line.index("ID:") + 4
            end = line.index(")", start)
            return line[start:end]
    return None


def _requested_time_available(availability_result: str, requested_time: str) -> bool:
    """Check if the user's requested time appears in the available slots."""
    if not requested_time:
        return False
    # Normalize time formats (e.g. "2pm" → "14:00", "14:00" stays)
    norm = requested_time.strip().replace(".", ":")
    return norm in availability_result


async def availability_node(state: GraphState) -> GraphState:
    """Check availability for the requested booking."""
    booking_details = state.get("booking_details", {})

    service_name = booking_details.get("service", "")
    date = booking_details.get("date", "")
    requested_time = booking_details.get("time", "")
    stylist = booking_details.get("stylist")

    # Look up service ID (use cached value if already resolved)
    service_id = booking_details.get("service_id")
    if not service_id:
        services_result = await get_services.ainvoke({})
        service_id = _find_service_id(services_result, service_name)

    if not service_id:
        state["response"] = (
            f"I couldn't find a service matching '{service_name}'. "
            "Could you please check the service name?"
        )
        state["current_node"] = "availability"
        state["needs_input"] = True
        return state

    booking_details["service_id"] = service_id

    # Resolve staff ID if a stylist was requested
    staff_id = booking_details.get("staff_id")
    if not staff_id and stylist:
        staff_result = await get_staff.ainvoke({})
        staff_id = _find_staff_id(staff_result, stylist)
        if staff_id:
            booking_details["staff_id"] = staff_id

    # Check availability
    availability_result = await check_availability.ainvoke(
        {"service_id": service_id, "date": date, "staff_id": staff_id or ""}
    )

    state["available_slots"] = [{"raw": availability_result}]

    if "No available slots" in availability_result or "No availability" in availability_result:
        llm = get_llm(temperature=0.3)
        prompt = f"""The customer wanted to book {service_name} on {date}, but there are no available slots.
Suggest they try a different date or time. Be helpful and friendly.
Availability info: {availability_result}"""
        response = await llm.ainvoke(prompt)
        state["response"] = response.content.strip()
        state["needs_input"] = True
    elif requested_time and _requested_time_available(availability_result, requested_time):
        # User already picked a time and it's available → proceed to execution
        state["needs_input"] = False
    else:
        # Show available slots and ask user to pick one
        llm = get_llm(temperature=0.3)
        prompt = f"""Present the available time slots to the customer and ask them to choose one.
Be concise and friendly.
Availability: {availability_result}
The customer wanted: {service_name} on {date}"""
        response = await llm.ainvoke(prompt)
        state["response"] = response.content.strip()
        state["needs_input"] = True

    state["current_node"] = "availability"
    state["booking_details"] = booking_details
    return state
