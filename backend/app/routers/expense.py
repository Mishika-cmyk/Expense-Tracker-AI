
from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User

from app.schemas.expense import (
    ExpenseCreate,
    ExpenseUpdate,
    ExpenseResponse,
    MonthlySummaryResponse,
    SpendingInsightResponse
)

from app.crud.expense import (
    create_expense,
    get_all_expenses,
    get_expense_by_id,
    update_expense,
    delete_expense,
    get_expense_summary,
    get_monthly_summary,
    get_spending_insights
)


router = APIRouter()


@router.post("/", response_model=ExpenseResponse)
def add_expense(
    expense: ExpenseCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return create_expense(
        db=db,
        expense=expense,
        user_id=current_user.id
    )


@router.get("/", response_model=list[ExpenseResponse])
def read_expenses(
    category: str = None,
    payment_method: str = None,
    start_date: date = None,
    end_date: date = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_all_expenses(
        db=db,
        user_id=current_user.id,
        category=category,
        payment_method=payment_method,
        start_date=start_date,
        end_date=end_date
    )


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
def monthly_expense_summary(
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


@router.get("/{expense_id}", response_model=ExpenseResponse)
def read_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    expense = get_expense_by_id(
        db=db,
        expense_id=expense_id,
        user_id=current_user.id
    )

    if not expense:
        raise HTTPException(
            status_code=404,
            detail="Expense not found."
        )

    return expense


@router.put("/{expense_id}", response_model=ExpenseResponse)
def edit_expense(
    expense_id: int,
    expense: ExpenseUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_expense = get_expense_by_id(
        db=db,
        expense_id=expense_id,
        user_id=current_user.id
    )

    if not db_expense:
        raise HTTPException(
            status_code=404,
            detail="Expense not found."
        )

    return update_expense(
        db=db,
        db_expense=db_expense,
        expense=expense
    )


@router.delete("/{expense_id}")
def remove_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_expense = get_expense_by_id(
        db=db,
        expense_id=expense_id,
        user_id=current_user.id
    )

    if not db_expense:
        raise HTTPException(
            status_code=404,
            detail="Expense not found."
        )

    delete_expense(
        db=db,
        db_expense=db_expense
    )

    return {
        "message": "Expense deleted successfully."
    }

