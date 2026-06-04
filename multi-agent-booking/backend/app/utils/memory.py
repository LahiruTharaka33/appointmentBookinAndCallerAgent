from typing import Any
import uuid

_sessions: dict[str, list[dict[str, str]]] = {}
_booking_state: dict[str, dict[str, Any]] = {}


def get_or_create_session(session_id: str | None = None) -> str:
    if session_id and session_id in _sessions:
        return session_id
    new_id = session_id or str(uuid.uuid4())
    _sessions[new_id] = []
    return new_id


def get_history(session_id: str) -> list[dict[str, str]]:
    return _sessions.get(session_id, [])


def add_message(session_id: str, role: str, content: str) -> None:
    if session_id not in _sessions:
        _sessions[session_id] = []
    _sessions[session_id].append({"role": role, "content": content})


def get_booking_state(session_id: str) -> dict[str, Any]:
    return _booking_state.get(session_id, {})


def set_booking_state(session_id: str, state: dict[str, Any]) -> None:
    _booking_state[session_id] = state


def clear_session(session_id: str) -> None:
    _sessions.pop(session_id, None)
    _booking_state.pop(session_id, None)
