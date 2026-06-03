"""Gradio chat interface for the Salon Booking Multi-Agent System."""

import os
import httpx
import gradio as gr
from dotenv import load_dotenv

load_dotenv()

API_URL = os.getenv("AGENT_API_URL", "http://localhost:8000")


async def chat_with_agent(message: str, history: list, session_id: str | None = None):
    """Send a message to the multi-agent system and get a response."""
    async with httpx.AsyncClient(timeout=30.0) as client:
        payload = {"message": message}
        if session_id:
            payload["session_id"] = session_id

        try:
            response = await client.post(f"{API_URL}/api/chat", json=payload)
            response.raise_for_status()
            data = response.json()
            return data["response"], data.get("session_id")
        except httpx.HTTPError as e:
            return f"Error connecting to the agent: {str(e)}", session_id


def create_interface():
    """Create the Gradio chat interface."""

    session_state = gr.State(value=None)

    with gr.Blocks(
        title="Salon Booking Assistant",
        theme=gr.themes.Soft(primary_hue="purple"),
    ) as demo:
        gr.Markdown(
            """
            # 💇 Salon Booking Assistant

            Welcome! I can help you with:
            - **Book an appointment** - Choose a service, date, and time
            - **Cancel an appointment** - Cancel an existing booking
            - **Reschedule** - Change your appointment time
            - **Ask questions** - About our services, pricing, or availability

            Just type your message below to get started!
            """
        )

        chatbot = gr.Chatbot(
            label="Chat",
            height=500,
            type="messages",
        )

        with gr.Row():
            msg = gr.Textbox(
                label="Your message",
                placeholder="Type your message here... (e.g., 'I'd like to book a haircut')",
                scale=4,
            )
            send_btn = gr.Button("Send", variant="primary", scale=1)

        with gr.Row():
            clear_btn = gr.Button("Clear Chat")

        async def respond(message, chat_history, session_id):
            if not message.strip():
                return "", chat_history, session_id

            chat_history = chat_history or []
            chat_history.append({"role": "user", "content": message})

            response, new_session_id = await chat_with_agent(
                message, chat_history, session_id
            )

            chat_history.append({"role": "assistant", "content": response})

            return "", chat_history, new_session_id or session_id

        def clear_chat():
            return [], None

        msg.submit(
            respond,
            [msg, chatbot, session_state],
            [msg, chatbot, session_state],
        )
        send_btn.click(
            respond,
            [msg, chatbot, session_state],
            [msg, chatbot, session_state],
        )
        clear_btn.click(clear_chat, [], [chatbot, session_state])

    return demo


if __name__ == "__main__":
    demo = create_interface()
    demo.launch(server_name="0.0.0.0", server_port=7860)
