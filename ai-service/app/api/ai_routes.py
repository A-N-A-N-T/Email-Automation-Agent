from fastapi import APIRouter, Header

from app.services.llm_service import get_llm
from app.schemas.email_schema import GenerateEmailRequest
from app.services.email_service import email_service
from app.services.backend_service import backend_service

router = APIRouter(
    prefix="/ai",
    tags=["AI"],
)


@router.get("/health")
async def health():
    return {
        "status": "running"
    }


@router.get("/llm-test")
async def llm_test():

    llm = get_llm()

    response = llm.invoke(
        "Reply only with 'LLM Connected Successfully'"
    )

    return {
        "response": response.content
    }


@router.post("/generate-email")
async def generate_email(
    request: GenerateEmailRequest,
    authorization: str = Header(...)
):

    return await email_service.generate_email(
        jwt_token=authorization,
        to=request.to,
        prompt=request.prompt,
        recipient_name=request.recipient_name,
        sender_name=request.sender_name,
        company_name=request.company_name
    )


@router.post("/send-email")
async def send_email(
    body: dict,
    authorization: str = Header(...)
):

    return await backend_service.send_email(
        jwt_token=authorization,
        to=body["to"],
        subject=body["subject"],
        body=body["body"]
    )