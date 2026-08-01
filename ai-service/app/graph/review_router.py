from app.state.email_state import EmailState


def review_router(state: EmailState):

    status = state["review_status"].strip().lower()
    retry_count = state.get("retry_count", 0)
    max_retries = state["max_retries"]

    print(f"Status: {status}")
    print(f"Retry: {retry_count}/{max_retries}")

    if status == "approved":
        return "approved"

    if retry_count >= max_retries:
        return "approved"      # Temporary
        # Later we'll return "failed"

    return "rewriter"