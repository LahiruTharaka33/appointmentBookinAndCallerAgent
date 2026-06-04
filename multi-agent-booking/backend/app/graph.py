from langgraph.graph import StateGraph, END
from .state import GraphState
from .nodes import (
    router_node,
    qa_node,
    booking_node,
    slot_filling_node,
    availability_node,
    booking_execution_node,
    cancellation_node,
    rescheduling_node,
    unknown_node,
    response_generator_node,
)


def route_by_intent(state: GraphState) -> str:
    """Route to the appropriate node based on classified intent."""
    intent = state.get("intent", "unknown")
    routing = {
        "booking": "booking",
        "cancellation": "cancellation",
        "rescheduling": "rescheduling",
        "qa": "qa",
        "unknown": "unknown",
    }
    return routing.get(intent, "unknown")


def route_after_booking(state: GraphState) -> str:
    """Determine next step after booking entity extraction."""
    booking_details = state.get("booking_details", {})
    required = ["service", "date", "time", "customer_name", "customer_phone"]
    missing = [f for f in required if not booking_details.get(f)]

    if missing:
        return "slot_filling"
    return "availability"


def route_after_slot_filling(state: GraphState) -> str:
    """After slot filling, check if we're ready to proceed."""
    if state.get("current_node") == "slot_filling_complete":
        return "availability"
    return "response_gen"


def route_after_availability(state: GraphState) -> str:
    """After checking availability, proceed to execution or ask user."""
    if state.get("needs_input"):
        return "response_gen"
    return "booking_execution"


def build_graph() -> StateGraph:
    """Build the multi-agent booking graph."""
    workflow = StateGraph(GraphState)

    # Add nodes
    workflow.add_node("router", router_node)
    workflow.add_node("qa", qa_node)
    workflow.add_node("booking", booking_node)
    workflow.add_node("slot_filling", slot_filling_node)
    workflow.add_node("availability", availability_node)
    workflow.add_node("booking_execution", booking_execution_node)
    workflow.add_node("cancellation", cancellation_node)
    workflow.add_node("rescheduling", rescheduling_node)
    workflow.add_node("unknown", unknown_node)
    workflow.add_node("response_gen", response_generator_node)

    # Set entry point
    workflow.set_entry_point("router")

    # Add conditional edges from router
    workflow.add_conditional_edges(
        "router",
        route_by_intent,
        {
            "booking": "booking",
            "cancellation": "cancellation",
            "rescheduling": "rescheduling",
            "qa": "qa",
            "unknown": "unknown",
        },
    )

    # Booking flow
    workflow.add_conditional_edges(
        "booking",
        route_after_booking,
        {
            "slot_filling": "slot_filling",
            "availability": "availability",
        },
    )

    workflow.add_conditional_edges(
        "slot_filling",
        route_after_slot_filling,
        {
            "availability": "availability",
            "response_gen": "response_gen",
        },
    )

    workflow.add_conditional_edges(
        "availability",
        route_after_availability,
        {
            "response_gen": "response_gen",
            "booking_execution": "booking_execution",
        },
    )

    # Terminal edges
    workflow.add_edge("booking_execution", "response_gen")
    workflow.add_edge("cancellation", "response_gen")
    workflow.add_edge("rescheduling", "response_gen")
    workflow.add_edge("qa", "response_gen")
    workflow.add_edge("unknown", "response_gen")
    workflow.add_edge("response_gen", END)

    return workflow


def get_compiled_graph():
    """Get the compiled graph ready for execution."""
    workflow = build_graph()
    return workflow.compile()
