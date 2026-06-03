from ..state import GraphState
from ..tools.availability_tools import check_availability
from ..tools.service_tools import get_services
from ..utils.llm import get_llm


async def availability_node(state: GraphState) -> GraphState:
    """Check availability for the requested booking."""
    booking_details = state.get("booking_details", {})

    service_name = booking_details.get("service", "")
    date = booking_details.get("date", "")
    stylist = booking_details.get("stylist")

    # Look up service ID
    services_result = await get_services.ainvoke({})
    service_id = None
    staff_id = None

    # Parse services to find matching one
    if "ID:" in services_result:
        for line in services_result.split("\n"):
            if service_name.lower() in line.lower() and "ID:" in line:
                start = line.index("ID:") + 4
                end = line.index(")", start)
                service_id = line[start:end]
                break

    if not service_id:
        state["response"] = (
            f"I couldn't find a service matching '{service_name}'. "
            "Could you please check the service name?"
        )
        state["current_node"] = "availability"
        state["needs_input"] = True
        return state

    # Check availability
    availability_result = await check_availability.ainvoke(
        {"service_id": service_id, "date": date, "staff_id": staff_id or ""}
    )

    state["available_slots"] = [{"raw": availability_result}]
    booking_details["service_id"] = service_id

    if "No available slots" in availability_result:
        llm = get_llm(temperature=0.3)
        prompt = f"""The customer wanted to book {service_name} on {date}, but there are no available slots.
Suggest they try a different date or time. Be helpful and friendly.
Availability info: {availability_result}"""
        response = await llm.ainvoke(prompt)
        state["response"] = response.content.strip()
        state["needs_input"] = True
    else:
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
