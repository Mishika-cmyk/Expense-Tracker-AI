
def generate_spending_insight(
    total_spending: float,
    average_expense: float,
    highest_category: str,
    highest_category_amount: float
):
    if total_spending == 0:
        return "You have no expenses yet. Start tracking your expenses to get spending insights."

    message = (
        f"Your total spending is ₹{total_spending:.2f}. "
        f"Your highest spending category is {highest_category}, "
        f"with ₹{highest_category_amount:.2f} spent. "
        f"Your average expense is ₹{average_expense:.2f}. "
        f"Consider monitoring your {highest_category} expenses."
    )

    return message

