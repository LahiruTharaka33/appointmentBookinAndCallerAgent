from ..state import GraphState


async def unknown_node(state: GraphState) -> GraphState:
    """Handle unknown/unclear intents."""
    state["response"] = (
        "I'm not quite sure what you'd like to do. I can help you with:\n"
        "- **Book an appointment** - Just tell me what service you'd like\n"
        "- **Cancel an appointment** - I'll need your phone number\n"
        "- **Reschedule an appointment** - Tell me the new date/time\n"
        "- **Ask questions** - About our services, prices, or availability\n\n"
        "How can I help you today?"
    )
    state["current_node"] = "unknown"
    state["needs_input"] = True
    return state
