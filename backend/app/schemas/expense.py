
from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class ExpenseCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=100)
    amount: float = Field(..., gt=0)
    category: str = Field(..., min_length=1, max_length=50)
    payment_method: str = Field(..., min_length=1, max_length=50)
    expense_date: date
    notes: Optional[str] = Field(
        default=None,
        max_length=255
    )


class ExpenseUpdate(BaseModel):
    title: Optional[str] = Field(
        default=None,
        min_length=1,
        max_length=100
    )
    amount: Optional[float] = Field(
        default=None,
        gt=0
    )
    category: Optional[str] = Field(
        default=None,
        min_length=1,
        max_length=50
    )
    payment_method: Optional[str] = Field(
        default=None,
        min_length=1,
        max_length=50
    )
    expense_date: Optional[date] = None
    notes: Optional[str] = Field(
        default=None,
        max_length=255
    )


class ExpenseResponse(BaseModel):
    id: int
    title: str
    amount: float
    category: str
    payment_method: str
    expense_date: date
    notes: Optional[str] = None
    created_at: datetime
    user_id: int

    model_config = ConfigDict(from_attributes=True)


class MonthlySummaryResponse(BaseModel):
    month: str
    total_amount: float


class SpendingInsightResponse(BaseModel):
    total_spending: float
    average_expense: float
    highest_category: str
    highest_category_amount: float
    message: str

