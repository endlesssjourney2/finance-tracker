import type { Transaction } from "./Transactions";

export type ImportedTransaction = Pick<
  Transaction,
  "type" | "title" | "amount" | "currency" | "description" | "category" | "date"
>;

export type ImportedData = {
  transactions: ImportedTransaction[];
};
