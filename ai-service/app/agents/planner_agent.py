from langchain_core.prompts import ChatPromptTemplate

from app.prompts.planner_prompt import PLANNER_PROMPT
from app.schemas.planner_schema import PlannerResponse
from app.services.llm_service import get_llm
from app.state.email_state import EmailState


planner_llm = get_llm().with_structured_output(
    PlannerResponse
)


def planner_agent(state: EmailState):


    print("Planning agent is working!")
    chain = (
        ChatPromptTemplate.from_template(
            PLANNER_PROMPT
        )
        | planner_llm
    )

    response = chain.invoke(
        {
            "prompt": state["prompt"]
        }
    )

    return {
        "intent": response.intent,
        "tone": response.tone,
        "recipient": response.recipient,
        "next_node": response.intent
    }