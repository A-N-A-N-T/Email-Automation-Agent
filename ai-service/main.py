from fastapi import FastAPI    

from app.api.ai_routes import router as ai_router

app = FastAPI(
    title = "AI automation service"
)

app.include_router(ai_router)