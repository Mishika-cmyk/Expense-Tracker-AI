import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Expense {

  private apiUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('access_token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getExpenses() {
    return this.http.get(
      `${this.apiUrl}/expenses/`,
      {
        headers: this.getHeaders()
      }
    );
  }

  addExpense(expense: any) {
    return this.http.post(
      `${this.apiUrl}/expenses/`,
      expense,
      {
        headers: this.getHeaders()
      }
    );
  }

  updateExpense(id: number, expense: any) {
    return this.http.put(
      `${this.apiUrl}/expenses/${id}`,
      expense,
      {
        headers: this.getHeaders()
      }
    );
  }

  deleteExpense(id: number) {
    return this.http.delete(
      `${this.apiUrl}/expenses/${id}`,
      {
        headers: this.getHeaders()
      }
    );
  }

  getSummary() {
    return this.http.get(
      `${this.apiUrl}/expenses/summary`,
      {
        headers: this.getHeaders()
      }
    );
  }

  getMonthlySummary() {
    return this.http.get(
      `${this.apiUrl}/expenses/monthly-summary`,
      {
        headers: this.getHeaders()
      }
    );
  }

  getSpendingInsights() {
    return this.http.get(
      `${this.apiUrl}/expenses/insights`,
      {
        headers: this.getHeaders()
      }
    );
  }
}