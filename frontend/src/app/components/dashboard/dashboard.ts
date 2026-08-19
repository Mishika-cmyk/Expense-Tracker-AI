import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Expense } from '../../services/expense';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  totalExpenses = 0;
  totalAmount = 0;
  categorySummary: { [key: string]: number } = {};

  averageExpense = 0;
  highestCategory = 'None';
  highestCategoryAmount = 0;
  insightMessage = '';

  monthlySummary: { month: string; total_amount: number }[] = [];

  constructor(
    private expenseService: Expense,
    private authService: AuthService,
    private router: Router,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadSummary();
    this.loadInsights();
    this.loadMonthlySummary();
  }

  loadSummary(): void {
    this.expenseService.getSummary().subscribe({
      next: (response: any) => {
        this.totalExpenses = response.total_expenses;
        this.totalAmount = response.total_amount;
        this.categorySummary = response.category_summary;

        console.log('Summary loaded:', response);

        this.changeDetectorRef.detectChanges();
      },

      error: (error: any) => {
        console.error('Failed to load summary:', error);
      }
    });
  }

  loadInsights(): void {
    this.expenseService.getSpendingInsights().subscribe({
      next: (response: any) => {
        this.averageExpense = response.average_expense;
        this.highestCategory = response.highest_category;
        this.highestCategoryAmount = response.highest_category_amount;
        this.insightMessage = response.message;

        console.log('Insights loaded:', response);

        this.changeDetectorRef.detectChanges();
      },

      error: (error: any) => {
        console.error('Failed to load spending insights:', error);
      }
    });
  }

  loadMonthlySummary(): void {
    this.expenseService.getMonthlySummary().subscribe({
      next: (response: any) => {
        this.monthlySummary = response;

        console.log('Monthly summary loaded:', response);

        this.changeDetectorRef.detectChanges();
      },

      error: (error: any) => {
        console.error('Failed to load monthly summary:', error);
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}