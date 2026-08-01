from typing import TypedDict


class EmailState(TypedDict):
    prompt: str

    subject: str

    body: str

    intent: str
    tone: str
    recipient: str
    next_node: str

    review_status: str
    review_feedback: str
    retry_count: int  # this will prevent from infinite loop
    max_retries: int

    email_sent: bool
    message_id: str

    to: str
    jwt_token: str
    recipient_name: str
    sender_name: str
    company_name: str
 
        