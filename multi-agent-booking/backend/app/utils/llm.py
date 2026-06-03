from langchain_openai import ChatOpenAI
from ..config import OPENAI_API_KEY, OPENAI_MODEL


def get_llm(temperature: float = 0.0) -> ChatOpenAI:
    return ChatOpenAI(
        model=OPENAI_MODEL,
        temperature=temperature,
        api_key=OPENAI_API_KEY,
    )
