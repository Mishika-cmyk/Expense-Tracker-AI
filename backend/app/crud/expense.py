
from sqlalchemy.orm import Session
from sqlalchemy import func
from sqlalchemy.exc import SQLAlchemyError

from app.models.expense import Expense
from app.schemas.expense import ExpenseCreate, ExpenseUpdate


def create_expense(
    db: Session,
    expense: ExpenseCreate,
    user_id: int
):
    db_expense = Expense(
        title=expense.title,
        amount=expense.amount,
        category=expense.category,
        payment_method=expense.payment_method,
        expense_date=expense.expense_date,
        notes=expense.notes,
        user_id=user_id
    )

    try:
        db.add(db_expense)
        db.commit()
        db.refresh(db_expense)

        return db_expense

    except SQLAlchemyError:
        db.rollback()
        raise


def get_all_expenses(
    db: Session,
    user_id: int,
    category: str = None,
    payment_method: str = None,
    start_date=None,
    end_date=None
):
    query = db.query(Expense).filter(
        Expense.user_id == user_id
    )

    if category:
        query = query.filter(
            Expense.category == category
        )

    if payment_method:
        query = query.filter(
            Expense.payment_method == payment_method
        )

    if start_date:
        query = query.filter(
            Expense.expense_date >= start_date
        )

    if end_date:
        query = query.filter(
            Expense.expense_date <= end_date
        )

    return query.all()


def get_expense_by_id(
    db: Session,
    expense_id: int,
    user_id: int
):
    return db.query(Expense).filter(
        Expense.id == expense_id,
        Expense.user_id == user_id
    ).first()


def update_expense(
    db: Session,
    db_expense: Expense,
    expense: ExpenseUpdate
):
    update_data = expense.model_dump(
        exclude_unset=True
    )

    for key, value in update_data.items():
        setattr(db_expense, key, value)

    try:
        db.commit()
        db.refresh(db_expense)

        return db_expense

    except SQLAlchemyError:
        db.rollback()
        raise


def delete_expense(
    db: Session,
    db_expense: Expense
):
    try:
        db.delete(db_expense)
        db.commit()

    except SQLAlchemyError:
        db.rollback()
        raise


def get_expense_summary(
    db: Session,
    user_id: int
):
    total_expenses = db.query(
        func.count(Expense.id)
    ).filter(
        Expense.user_id == user_id
    ).scalar()

    total_amount = db.query(
        func.sum(Expense.amount)
    ).filter(
        Expense.user_id == user_id
    ).scalar()

    category_data = db.query(
        Expense.category,
        func.sum(Expense.amount)
    ).filter(
        Expense.user_id == user_id
    ).group_by(
        Expense.category
    ).all()

    category_summary = {}

    for category, amount in category_data:
        category_summary[category] = amount

    return {
        "total_expenses": total_expenses,
        "total_amount": total_amount or 0,
        "category_summary": category_summary
    }


def get_monthly_summary(
    db: Session,
    user_id: int
):
    monthly_data = db.query(
        Expense.expense_date,
        func.sum(Expense.amount)
    ).filter(
        Expense.user_id == user_id
    ).group_by(
        Expense.expense_date
    ).order_by(
        Expense.expense_date
    ).all()

    monthly_summary = {}

    for expense_date, amount in monthly_data:
        month = expense_date.strftime("%Y-%m")

        if month not in monthly_summary:
            monthly_summary[month] = 0

        monthly_summary[month] += amount

    return [
        {
            "month": month,
            "total_amount": total_amount
        }
        for month, total_amount in monthly_summary.items()
    ]


def get_spending_insights(
    db: Session,
    user_id: int
):
    expenses = db.query(Expense).filter(
        Expense.user_id == user_id
    ).all()

    if not expenses:
        return {
            "total_spending": 0,
            "average_expense": 0,
            "highest_category": "None",
            "highest_category_amount": 0,
            "message": "No expenses available to analyze."
        }

    total_spending = sum(
        expense.amount for expense in expenses
    )

    average_expense = total_spending / len(expenses)

    category_totals = {}

    for expense in expenses:
        if expense.category not in category_totals:
            category_totals[expense.category] = 0

        category_totals[expense.category] += expense.amount

    highest_category = max(
        category_totals,
        key=category_totals.get
    )

    highest_category_amount = category_totals[
        highest_category
    ]

    message = (
        f"Your highest spending is on "
        f"{highest_category}."
    )

    return {
        "total_spending": total_spending,
        "average_expense": average_expense,
        "highest_category": highest_category,
        "highest_category_amount": highest_category_amount,
        "message": message
    }

