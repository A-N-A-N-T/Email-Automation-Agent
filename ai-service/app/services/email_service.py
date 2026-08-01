from app.graph.email_graph import email_graph

class EmailService:

    async def generate_email(
        self,
        jwt_token: str,
        to: str,
        prompt: str,
        recipient_name: str | None = None,
        sender_name: str | None = None,
        company_name: str | None = None
    ):
        result = await email_graph.ainvoke(
            {
                "jwt_token": jwt_token,
                "to": to,
                "prompt": prompt,

                "recipient_name": recipient_name,
                "sender_name": sender_name,
                "company_name": company_name,

                "retry_count": 0,
                "max_retries": 2
            }
        )

        # Return only the essential fields — never expose the JWT token
        return {
            "subject": result.get("subject", ""),
            "body": result.get("body", ""),
            "review_status": result.get("review_status", ""),
            "review_feedback": result.get("review_feedback", ""),
            "retry_count": result.get("retry_count", 0),
        }
email_service = EmailService()
