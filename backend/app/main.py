
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.database import Base, engine
from app.models.user import User
from app.models.expense import Expense

from app.routers import user as user_router
from app.routers import expense as expense_router
from app.routers import analytics as analytics_router


app = FastAPI(
    title="Expense Tracker AI API",
    version="1.0.0"
)


Base.metadata.create_all(bind=engine)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(
    user_router.router,
    prefix="/users",
    tags=["Users"]
)


app.include_router(
    expense_router.router,
    prefix="/expenses",
    tags=["Expenses"]
)


app.include_router(
    analytics_router.router,
    prefix="/expenses",
    tags=["Analytics"]
)


@app.get("/")
def root():
    return {
        "message": "Welcome to Expense Tracker AI API"
    }

