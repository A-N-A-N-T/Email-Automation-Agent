from typing import Optional
from pydantic import BaseModel


class GenerateEmailRequest(BaseModel):
    to: str
    prompt: str

    recipient_name: Optional[str] = None
    sender_name: Optional[str] = None
    company_name: Optional[str] = None



class EmailResponse(BaseModel):
    subject: str
    body: str