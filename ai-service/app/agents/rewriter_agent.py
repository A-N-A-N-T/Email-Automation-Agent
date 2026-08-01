from langchain_core.prompts import ChatPromptTemplate

from app.prompts.rewriter_prompt import REWRITER_PROMPT
from app.schemas.email_schema import EmailResponse
from app.services.llm_service import get_llm
from app.state.email_state import EmailState


rewriter_llm = get_llm().with_structured_output(
    EmailResponse
)


def rewriter_agent(state: EmailState):

    print("Rewriter Agent Executed")

    chain = (
        ChatPromptTemplate.from_template(
            REWRITER_PROMPT
        )
        | rewriter_llm
    )

    response = chain.invoke(
        {
            "prompt": state["prompt"],
            "intent": state["intent"],
            "tone": state["tone"],
            "recipient": state["recipient"],
            "subject": state["subject"],
            "body": state["body"],
            "review_feedback": state["review_feedback"],
            "recipient_name": state.get("recipient_name"),
            "sender_name": state.get("sender_name"),
            "company_name": state.get("company_name"),
        }
    )

    return {
        "subject": response.subject,
        "body": response.body,
        "retry_count": state.get("retry_count", 0) + 1
    }