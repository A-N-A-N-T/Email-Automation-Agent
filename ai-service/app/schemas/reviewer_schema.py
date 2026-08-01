from typing import Literal
from pydantic import BaseModel


class ReviewerResponse(BaseModel):
    review_status: Literal["approved", "rejected"]
    review_feedback: str