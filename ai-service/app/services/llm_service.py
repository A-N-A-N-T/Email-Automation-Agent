import os

from dotenv import load_dotenv

from langchain_mistralai import ChatMistralAI   
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()


def get_llm():

    provider = os.getenv("LLM_PROVIDER", "mistral").lower()

    if provider == "gemini":
        return ChatGoogleGenerativeAI(
            model="gemini-2.5-flash",
            google_api_key=os.getenv("GEMINI_API_KEY"),
            temperature=0.3,
        )

    return ChatMistralAI(
        model="mistral-small-latest",
        api_key=os.getenv("MISTRAL_API_KEY"),
        temperature=0.3,
    )