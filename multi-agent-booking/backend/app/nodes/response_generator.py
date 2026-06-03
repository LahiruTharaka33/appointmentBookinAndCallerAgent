from ..state import GraphState


async def response_generator_node(state: GraphState) -> GraphState:
    """Final node that ensures we have a response ready."""
    if not state.get("response"):
        state["response"] = "I'm sorry, something went wrong. Could you please try again?"
    state["current_node"] = "response_generator"
    return state
