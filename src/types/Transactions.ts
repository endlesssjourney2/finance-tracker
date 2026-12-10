export type TransactionType = "expense" | "income";

export type Transaction = {
  id: string;
  user_id: string;
  type: TransactionType;
  title: string;
  amount: number;
  description: string | null;
  category: string;
  date: string;
  created_at: string;
  updated_at: string;
};

export type Transactions = Transaction[];

export type TransactionsPayload = Omit<
  Transaction,
  "id" | "user_id" | "created_at" | "updated_at"
>;

export type UpdateTransactionPayload = Partial<TransactionsPayload>;

export type UpdateTransactionParams = {
  transactionId: string;
  payload: UpdateTransactionPayload;
};
