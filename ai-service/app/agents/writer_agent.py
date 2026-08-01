from langchain_core.prompts import ChatPromptTemplate

from app.prompts.writer_prompt import WRITER_PROMPT
from app.schemas.email_schema import EmailResponse
from app.services.llm_service import get_llm
from app.state.email_state import EmailState


writer_llm = get_llm().with_structured_output(
    EmailResponse
)


def writer_agent(state: EmailState):

    print("Writer Agent Executed")
    retry_count = state.get("retry_count", 0) + 1
    print(f"Retry Count: {retry_count}")
    chain = (
        ChatPromptTemplate.from_template(
            WRITER_PROMPT
        )
        | writer_llm
    )

    response = chain.invoke(
        {
            "prompt": state["prompt"],
            "intent": state["intent"],
            "tone": state["tone"],
            "recipient": state["recipient"],
            "feedback": state.get("review_feedback", ""),
            "recipient_name": state.get("recipient_name"),
            "sender_name": state.get("sender_name"),
            "company_name": state.get("company_name"),
        }
    )
    
    return {
        "subject": response.subject,
        "body": response.body,
        "retry_count": retry_count,
    }