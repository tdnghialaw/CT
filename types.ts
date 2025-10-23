export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  date: string;
  categoryId: string;
  accountId: string;
}

export type ViewType = 'day' | 'month' | 'year';

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
}

export interface Account {
  id: string;
  name: string;
}

export interface Budget {
    id: string;
    categoryId: string;
    amount: number;
    period: string; // Format: 'YYYY-MM'
}
