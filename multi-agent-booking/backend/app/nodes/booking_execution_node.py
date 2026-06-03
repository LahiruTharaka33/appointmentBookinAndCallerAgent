from ..state import GraphState
from ..tools.booking_tools import create_appointment
from ..utils.api_client import api_client
from ..utils.llm import get_llm


async def booking_execution_node(state: GraphState) -> GraphState:
    """Execute the actual booking via the API."""
    booking_details = state.get("booking_details", {})

    service_id = booking_details.get("service_id", "")
    date = booking_details.get("date", "")
    time = booking_details.get("time", "")
    customer_name = booking_details.get("customer_name", "")
    customer_phone = booking_details.get("customer_phone", "")

    try:
        # Get or create customer
        customer_result = await api_client.create_customer(
            {"name": customer_name, "phone": customer_phone}
        )
        if not customer_result.get("success"):
            state["response"] = "Sorry, there was an issue with your customer information. Please try again."
            state["current_node"] = "booking_execution"
            state["needs_input"] = True
            return state

        customer_id = customer_result["data"]["id"]

        # Get staff ID (use first available if not specified)
        staff_id = booking_details.get("staff_id", "")
        if not staff_id:
            staff_result = await api_client.get_staff()
            if staff_result.get("success") and staff_result["data"]:
                staff_id = staff_result["data"][0]["id"]

        # Create appointment datetime
        appointment_dt = f"{date}T{time}:00.000Z"

        result = await create_appointment.ainvoke(
            {
                "service_id": service_id,
                "staff_id": staff_id,
                "customer_id": customer_id,
                "appointment_date_time": appointment_dt,
            }
        )

        llm = get_llm(temperature=0.3)
        prompt = f"""The booking result is: {result}
Generate a friendly confirmation message for the customer. Include:
- Confirmation that the appointment is booked
- The date and time
- Any relevant details
Keep it concise and professional."""
        response = await llm.ainvoke(prompt)
        state["response"] = response.content.strip()

    except Exception as e:
        state["response"] = f"Sorry, there was an error booking your appointment: {str(e)}. Please try again."
        state["error"] = str(e)

    state["current_node"] = "booking_execution"
    state["needs_input"] = True
    state["booking_details"] = {}  # Reset after booking
    return state
