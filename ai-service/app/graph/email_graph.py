from langgraph.graph import StateGraph, START, END

from app.state.email_state import EmailState

from app.agents.planner_agent import planner_agent
from app.agents.writer_agent import writer_agent
from app.agents.reviewer_agent import reviewer_agent
from app.agents.rewriter_agent import rewriter_agent

from app.graph.router import route_after_planner
from app.graph.review_router import review_router

builder = StateGraph(EmailState)

# ==========================
# Add Nodes
# ==========================

builder.add_node(
    "planner",
    planner_agent
)

builder.add_node(
    "writer",
    writer_agent
)

builder.add_node(
    "reviewer",
    reviewer_agent
)

builder.add_node(
    "rewriter",
    rewriter_agent
)

# ==========================
# Add Edges
# ==========================

builder.add_edge(
    START,
    "planner"
)

builder.add_conditional_edges(
    "planner",
    route_after_planner,
    {
        "writer": "writer",
        "improver": "writer",
        "reply": "writer",
        "scheduler": "writer",
    }
)

builder.add_edge(
    "writer",
    "reviewer"
)

builder.add_conditional_edges(
    "reviewer",
    review_router,
    {
        "approved": END,
        "rewriter": "rewriter",
    }
)

builder.add_edge(
    "rewriter",
    "reviewer"
)

# ==========================
# Compile Graph
# ==========================

email_graph = builder.compile()