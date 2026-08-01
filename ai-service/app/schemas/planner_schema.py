from pydantic import BaseModel


class PlannerResponse(BaseModel):
    intent: str
    tone: str
    recipient: str