import json
from ..state import GraphState
from ..utils.llm import get_llm
from ..prompts.booking_prompts import BOOKING_INTENT_PROMPT


async def booking_node(state: GraphState) -> GraphState:
    """Extract booking details from the user's message."""
    llm = get_llm(temperature=0.0)
    messages = state["messages"]
    last_message = messages[-1]["content"] if messages else ""

    history = "\n".join(
        [f"{m['role']}: {m['content']}" for m in messages[-4:]]
    )

    prompt = f"""{BOOKING_INTENT_PROMPT}

Conversation history:
{history}

Customer message: {last_message}

Extract booking entities (JSON):"""

    response = await llm.ainvoke(prompt)
    content = response.content.strip()

    try:
        if "{" in content:
            json_str = content[content.index("{") : content.rindex("}") + 1]
            entities = json.loads(json_str)
        else:
            entities = {}
    except (json.JSONDecodeError, ValueError):
        entities = {}

    # Merge with existing booking details
    existing = state.get("booking_details", {})
    for key, value in entities.items():
        if value:
            existing[key] = value

    state["booking_details"] = existing
    state["entities"] = entities
    state["current_node"] = "booking"
    return state
