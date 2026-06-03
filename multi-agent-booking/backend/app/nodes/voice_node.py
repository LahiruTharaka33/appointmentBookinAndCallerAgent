from ..state import GraphState
from ..utils.voice import speech_to_text, text_to_speech


async def voice_node(state: GraphState) -> GraphState:
    """Handle voice input/output processing."""
    # This node wraps the response for voice output
    response = state.get("response", "")

    # For voice responses, keep them shorter and more conversational
    if len(response) > 200:
        # Truncate long responses for voice
        sentences = response.split(". ")
        voice_response = ". ".join(sentences[:3]) + "."
        state["response"] = voice_response

    state["current_node"] = "voice"
    return state
