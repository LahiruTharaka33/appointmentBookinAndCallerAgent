import re
from ..state import GraphState
from ..utils.llm import get_llm
from ..utils.api_client import api_client
from ..tools.booking_tools import reschedule_appointment


def _extract_phone(text: str) -> str | None:
    """Try to extract a phone number from text."""
    patterns = [
        r"\b(\d{3}[-.\s]?\d{3}[-.\s]?\d{4})\b",
        r"\b(\d{3}[-.\s]?\d{4})\b",
        r"\b(\+?\d{10,15})\b",
    ]
    for pattern in patterns:
        match = re.search(pattern, text)
        if match:
            return match.group(1)
    return None


async def rescheduling_node(state: GraphState) -> GraphState:
    """Handle appointment rescheduling requests."""
    llm = get_llm(temperature=0.3)
    messages = state["messages"]
    last_message = messages[-1]["content"] if messages else ""
    booking_details = state.get("booking_details", {})

    customer_phone = booking_details.get("customer_phone", "")

    # Try to extract phone from conversation if not in booking_details
    if not customer_phone:
        for msg in reversed(messages):
            phone = _extract_phone(msg["content"])
            if phone:
                customer_phone = phone
                booking_details["customer_phone"] = phone
                break

    if not customer_phone:
        state["response"] = (
            "I'd be happy to help you reschedule. "
            "Could you please provide your phone number so I can look up your appointment?"
        )
        state["current_node"] = "rescheduling"
        state["needs_input"] = True
        return state

    try:
        customer_result = await api_client.get_customer(customer_phone)
        if not customer_result.get("success"):
            state["response"] = (
                f"I couldn't find any bookings for {customer_phone}. "
                "Please check the number and try again."
            )
            state["current_node"] = "rescheduling"
            state["needs_input"] = True
            return state

        customer = customer_result["data"]
        appointments = [
            a for a in customer.get("appointments", []) if a["status"] == "scheduled"
        ]

        if not appointments:
            state["response"] = "You don't have any upcoming appointments to reschedule."
            state["current_node"] = "rescheduling"
            state["needs_input"] = True
            return state

        appointment_id = booking_details.get("appointment_id")
        new_date = booking_details.get("new_date")
        new_time = booking_details.get("new_time")

        # Try to find appointment ID mentioned in conversation
        if not appointment_id:
            for msg in reversed(messages):
                for apt in appointments:
                    if apt["id"] in msg["content"]:
                        appointment_id = apt["id"]
                        break
                if appointment_id:
                    break

        # Auto-select if only one appointment
        if not appointment_id and len(appointments) == 1:
            appointment_id = appointments[0]["id"]

        if not appointment_id:
            apt_list = "\n".join(
                [
                    f"- {a['service']['name']} on {a['appointmentDateTime']} (ID: {a['id']})"
                    for a in appointments
                ]
            )
            state["response"] = (
                f"I found these appointments:\n{apt_list}\n\n"
                "Which one would you like to reschedule, and to when?"
            )
            state["current_node"] = "rescheduling"
            state["needs_input"] = True
            return state

        if not new_date or not new_time:
            state["response"] = "What date and time would you like to reschedule to?"
            state["current_node"] = "rescheduling"
            state["needs_input"] = True
            return state

        new_datetime = f"{new_date}T{new_time}:00.000Z"
        result = await reschedule_appointment.ainvoke(
            {"appointment_id": appointment_id, "new_date_time": new_datetime}
        )
        state["response"] = result
        state["booking_details"] = {}

    except Exception as e:
        state["response"] = f"Sorry, there was an error rescheduling: {str(e)}"
        state["error"] = str(e)

    state["current_node"] = "rescheduling"
    state["needs_input"] = True
    return state
