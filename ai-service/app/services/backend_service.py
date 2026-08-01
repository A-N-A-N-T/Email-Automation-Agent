import os
import httpx
from dotenv import load_dotenv

load_dotenv()


class BackendService:

    def __init__(self):
        self.url = os.getenv("BACKEND_URL")

    async def send_email(
        self,
        jwt_token,
        to,
        subject,
        body
    ):

        async with httpx.AsyncClient() as client:

            response = await client.post(
                f"{self.url}/api/v1/email/send",
                headers={
                    "Authorization": jwt_token
                },
                json={
                    "to": to,
                    "subject": subject,
                    "body": body
                }
            )

        response.raise_for_status()

        return response.json()


backend_service = BackendService()