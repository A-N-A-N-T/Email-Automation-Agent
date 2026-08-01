from langchain_core.prompts import ChatPromptTemplate

from app.prompts.reviewer_prompt import REVIEWER_PROMPT
from app.schemas.reviewer_schema import ReviewerResponse
from app.services.llm_service import get_llm
from app.state.email_state import EmailState


review_llm = get_llm().with_structured_output(
    ReviewerResponse
)


def reviewer_agent(state: EmailState):

    print("Reviewer Agent Executed")


    chain = (
        ChatPromptTemplate.from_template(
            REVIEWER_PROMPT
        )
        | review_llm
    )

    response = chain.invoke(
        {
            "subject": state["subject"],
            "body": state["body"]
        }
    )

    print(f"Review Status: {response.review_status}")
    print(f"Review Feedback: {response.review_feedback}")

    return {
        "review_status": response.review_status,
        "review_feedback": response.review_feedback
    }