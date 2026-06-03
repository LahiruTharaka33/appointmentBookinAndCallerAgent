from typing import TypedDict, Literal, Any


class GraphState(TypedDict):
    messages: list[dict[str, str]]
    intent: str
    entities: dict[str, Any]
    booking_details: dict[str, Any]
    customer_info: dict[str, Any]
    available_slots: list[dict[str, Any]]
    current_node: str
    response: str
    needs_input: bool
    session_id: str
    error: str | None
