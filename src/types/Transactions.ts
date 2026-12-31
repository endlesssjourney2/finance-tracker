import type { Currency } from "./Currency";

export type TransactionType = "expense" | "income";

export type Transaction = {
  id: string;
  user_id: string;
  type: TransactionType;
  title: string;
  amount: number;
  description: string | null;
  category: string;
  category_id: string;
  date: string;
  currency: Currency;
  created_at: string;
  updated_at: string;
};

export type Transactions = Transaction[];

export type TransactionPayload = Omit<
  Transaction,
  "id" | "user_id" | "created_at" | "updated_at" | "currency" | "category"
> & {
  currency?: Currency;
};

export type UpdateTransactionPayload = Partial<TransactionPayload>;

export type UpdateTransactionParams = {
  transactionId: string;
  payload: UpdateTransactionPayload;
};
