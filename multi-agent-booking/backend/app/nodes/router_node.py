import json
from ..state import GraphState
from ..utils.llm import get_llm
from ..prompts.router_prompt import ROUTER_SYSTEM_PROMPT


async def router_node(state: GraphState) -> GraphState:
    """Route the user's message to the appropriate handler."""
    llm = get_llm(temperature=0.0)
    messages = state["messages"]
    last_message = messages[-1]["content"] if messages else ""

    history_context = ""
    if len(messages) > 1:
        recent = messages[-5:]
        history_context = "\n".join(
            [f"{m['role']}: {m['content']}" for m in recent]
        )

    prompt = f"""{ROUTER_SYSTEM_PROMPT}

Conversation history:
{history_context}

Current message: {last_message}

Classify the intent:"""

    response = await llm.ainvoke(prompt)
    content = response.content.strip()

    try:
        # Try to parse JSON from response
        if "{" in content:
            json_str = content[content.index("{") : content.rindex("}") + 1]
            result = json.loads(json_str)
            intent = result.get("intent", "unknown")
        else:
            intent = "unknown"
    except (json.JSONDecodeError, ValueError):
        intent = "unknown"

    state["intent"] = intent
    state["current_node"] = "router"
    return state
