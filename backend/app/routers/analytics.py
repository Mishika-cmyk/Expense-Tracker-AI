
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User

from app.crud.expense import (
    get_expense_summary,
    get_monthly_summary,
    get_spending_insights
)

from app.schemas.expense import (
    MonthlySummaryResponse,
    SpendingInsightResponse
)


router = APIRouter()


@router.get("/summary")
def expense_summary(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_expense_summary(
        db=db,
        user_id=current_user.id
    )


@router.get(
    "/monthly-summary",
    response_model=list[MonthlySummaryResponse]
)
def monthly_summary(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_monthly_summary(
        db=db,
        user_id=current_user.id
    )


@router.get(
    "/insights",
    response_model=SpendingInsightResponse
)
def spending_insights(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_spending_insights(
        db=db,
        user_id=current_user.id
    )

