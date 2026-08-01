from app.state.email_state import EmailState


def route_after_planner(state: EmailState):

    intent = state["next_node"]

    if intent == "compose":
        return "writer"

    if intent == "improve":
        return "improver"

    if intent == "reply":
        return "reply"

    if intent == "schedule":
        return "scheduler"

    return "writer"