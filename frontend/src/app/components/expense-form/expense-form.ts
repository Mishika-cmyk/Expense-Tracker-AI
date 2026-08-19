import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Expense } from '../../services/expense';

@Component({
  selector: 'app-expense-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css',
})
export class ExpenseForm implements OnInit {

  id: number | null = null;

  title = '';
  amount: number | null = null;
  category = '';
  payment_method = '';
  expense_date = '';
  notes = '';

  titleError = '';
  amountError = '';
  categoryError = '';
  paymentMethodError = '';
  dateError = '';
  formError = '';

  constructor(
    private expenseService: Expense,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const expenseId = this.route.snapshot.paramMap.get('id');

    if (expenseId) {
      this.id = Number(expenseId);
      this.loadExpense();
    }
  }

  loadExpense(): void {

    if (this.id === null) {
      return;
    }

    this.expenseService.getExpenses().subscribe({

      next: (expenses: any) => {

        const expense = expenses.find(
          (item: any) => item.id === this.id
        );

        if (expense) {

          this.title = expense.title;
          this.amount = expense.amount;
          this.category = expense.category;
          this.payment_method = expense.payment_method;
          this.expense_date = expense.expense_date;
          this.notes = expense.notes || '';

          this.cdr.detectChanges();
        }
      },

      error: (error: any) => {

        console.error('Failed to load expense:', error);

        this.formError = 'Unable to load the expense.';
      }
    });
  }

  saveExpense(): void {

    // Clear previous errors
    this.titleError = '';
    this.amountError = '';
    this.categoryError = '';
    this.paymentMethodError = '';
    this.dateError = '';
    this.formError = '';

    let hasError = false;

    // Title validation
    if (!this.title.trim()) {

      this.titleError = 'Title is required.';
      hasError = true;

    }

    // Amount validation
    if (this.amount === null || this.amount <= 0) {

      this.amountError = 'Please enter an amount greater than 0.';
      hasError = true;

    }

    // Category validation
    if (!this.category) {

      this.categoryError = 'Please select a category.';
      hasError = true;

    }

    // Payment method validation
    if (!this.payment_method) {

      this.paymentMethodError = 'Please select a payment method.';
      hasError = true;

    }

    // Date validation
    if (!this.expense_date) {

      this.dateError = 'Expense date is required.';
      hasError = true;

    }

    // Stop if validation fails
    if (hasError) {
      return;
    }

    const expense = {

      title: this.title.trim(),

      amount: this.amount,

      category: this.category,

      payment_method: this.payment_method,

      expense_date: this.expense_date,

      notes: this.notes.trim() || null
    };


    // Add new expense
    if (this.id === null) {

      this.expenseService.addExpense(expense).subscribe({

        next: (response) => {

          console.log(
            'Expense added successfully:',
            response
          );

          this.router.navigate(['/expenses']);
        },

        error: (error: any) => {

          console.error(
            'Failed to add expense:',
            error
          );

          this.formError =
            error.error?.detail ||
            'Unable to add expense. Please try again.';
        }

      });

    }

    // Update existing expense
    else {

      this.expenseService.updateExpense(
        this.id,
        expense
      ).subscribe({

        next: (response) => {

          console.log(
            'Expense updated successfully:',
            response
          );

          this.router.navigate(['/expenses']);
        },

        error: (error: any) => {

          console.error(
            'Failed to update expense:',
            error
          );

          this.formError =
            error.error?.detail ||
            'Unable to update expense. Please try again.';
        }

      });
    }
  }
}