export type Period = 3 | 6 | 9 | 12;

export type MonthlyTotal = {
  income: number;
  expense: number;
  date: string;
};

export type CategoriesTotal = {
  category: string;
  amount: number;
};

export type AllMonthTotals = Record<string, { income: number; expense: number }>;
