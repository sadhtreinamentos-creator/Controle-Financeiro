
export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  type: TransactionType;
  date: string;
}

export interface CategoryTotal {
  name: string;
  value: number;
  color: string;
}

export interface Summary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}
