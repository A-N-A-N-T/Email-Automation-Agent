from app.state.email_state import EmailState
from app.services.backend_service import backend_service


async def gmail_tool(state: EmailState):

    print("Gmail Tool Executed")
    
    response = await backend_service.send_email(
        jwt_token=state["jwt_token"],
        to=state["to"],
        subject=state["subject"],
        body=state["body"]
    )


    return {
        "email_sent": response["success"],
        "message_id": response["data"]["id"]
    }