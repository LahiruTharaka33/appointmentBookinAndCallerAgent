from ..state import GraphState
from ..utils.llm import get_llm
from ..prompts.qa_prompt import QA_SYSTEM_PROMPT
from ..tools.service_tools import get_services, get_service_details
from ..tools.staff_tools import get_staff


async def qa_node(state: GraphState) -> GraphState:
    """Handle general Q&A about services, pricing, staff, etc."""
    llm = get_llm(temperature=0.3)
    messages = state["messages"]
    last_message = messages[-1]["content"] if messages else ""

    # Fetch context from the booking system
    services_info = await get_services.ainvoke({})
    staff_info = await get_staff.ainvoke({})

    context = f"""Available information:
{services_info}

{staff_info}"""

    history = "\n".join(
        [f"{m['role']}: {m['content']}" for m in messages[-6:]]
    )

    prompt = f"""{QA_SYSTEM_PROMPT}

{context}

Conversation history:
{history}

Customer: {last_message}

Respond helpfully:"""

    response = await llm.ainvoke(prompt)
    state["response"] = response.content.strip()
    state["current_node"] = "qa"
    state["needs_input"] = True
    return state
