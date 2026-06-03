from ..state import GraphState
from ..utils.llm import get_llm
from ..prompts.booking_prompts import SLOT_FILLING_PROMPT


REQUIRED_FIELDS = ["service", "date", "time", "customer_name", "customer_phone"]


async def slot_filling_node(state: GraphState) -> GraphState:
    """Check what information is missing and ask the user for it."""
    llm = get_llm(temperature=0.3)
    booking_details = state.get("booking_details", {})

    missing = [f for f in REQUIRED_FIELDS if not booking_details.get(f)]

    if not missing:
        state["current_node"] = "slot_filling_complete"
        state["needs_input"] = False
        return state

    prompt = SLOT_FILLING_PROMPT.format(
        booking_details=booking_details,
        missing_fields=", ".join(missing),
    )

    response = await llm.ainvoke(prompt)
    state["response"] = response.content.strip()
    state["current_node"] = "slot_filling"
    state["needs_input"] = True
    return state
