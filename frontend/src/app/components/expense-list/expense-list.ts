import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Expense } from '../../services/expense';

@Component({
  selector: 'app-expense-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList implements OnInit {

  expenses: any[] = [];
  errorMessage = '';

  constructor(
    private expenseService: Expense,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadExpenses();
  }

  loadExpenses(): void {
    this.expenseService.getExpenses().subscribe({
      next: (response: any) => {
        this.expenses = response;

        console.log('Expenses loaded:', response);

        this.cdr.detectChanges();
      },

      error: (error: any) => {
        console.error('Failed to load expenses:', error);
        this.errorMessage = 'Unable to load expenses.';
      }
    });
  }

  deleteExpense(id: number): void {

    if (!confirm('Are you sure you want to delete this expense?')) {
      return;
    }

    this.expenseService.deleteExpense(id).subscribe({
      next: () => {
        console.log('Expense deleted successfully');
        this.loadExpenses();
      },

      error: (error: any) => {
        console.error('Failed to delete expense:', error);
      }
    });
  }
}