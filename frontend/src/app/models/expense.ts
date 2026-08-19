export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  payment_method: string;
  expense_date: string;
  notes?: string;
  created_at: string;
  user_id: number;
}