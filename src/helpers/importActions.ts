import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import type { ImportedData, ImportedTransaction } from "../types/Import";
import type { Categories } from "../types/Categories";
import type { TransactionsPayload } from "../types/Transactions";

dayjs.extend(customParseFormat);

const isValidTransaction = (transaction: unknown): transaction is ImportedTransaction => {
  if (
    typeof transaction !== "object" ||
    transaction === null ||
    Array.isArray(transaction)
  ) {
    return false;
  }

  if (
    !("title" in transaction) ||
    !("description" in transaction) ||
    !("type" in transaction) ||
    !("amount" in transaction) ||
    !("currency" in transaction) ||
    !("category" in transaction) ||
    !("date" in transaction)
  )
    return false;

  if (typeof transaction.title !== "string" || !transaction.title.trim()) return false;

  if (typeof transaction.description !== "string" && transaction.description !== null)
    return false;

  if (transaction.type !== "expense" && transaction.type !== "income") return false;

  if (
    typeof transaction.amount !== "number" ||
    !Number.isFinite(transaction.amount) ||
    transaction.amount <= 0
  )
    return false;

  if (
    transaction.currency !== "EUR" &&
    transaction.currency !== "PLN" &&
    transaction.currency !== "USD"
  )
    return false;

  if (
    typeof transaction.date !== "string" ||
    !dayjs(transaction.date, "YYYY-MM-DD", true).isValid()
  )
    return false;

  if (typeof transaction.category !== "string" || !transaction.category.trim())
    return false;

  return true;
};

const isValidImportData = (data: unknown): data is ImportedData => {
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    return false;
  }
  if (!("transactions" in data)) return false;

  if (!Array.isArray(data.transactions) || data.transactions.length === 0) return false;

  return data.transactions.every(isValidTransaction);
};

export const readJsonFile = async (file: File): Promise<ImportedData> => {
  const text = await file.text();

  const data = JSON.parse(text);

  const isValid = isValidImportData(data);

  if (!isValid) throw new Error("Not valid JSON file");

  return data;
};

export const prepareTransactionsForImport = (
  transactions: ImportedTransaction[],
  categories: Categories,
): TransactionsPayload[] => {
  return transactions.map((t) => {
    const category =
      categories.find(
        (c) =>
          c.name.trim().toLowerCase() === t.category.trim().toLowerCase() &&
          c.type === t.type,
      ) ??
      categories.find(
        (c) => c.name === "Other" && c.type === t.type && c.user_id === null,
      );

    if (!category) throw new Error("Default category not found");

    return {
      type: t.type,
      title: t.title.trim(),
      amount: t.amount,
      description: t.description?.trim() || null,
      date: t.date,
      category_id: category.id,
      currency: t.currency,
    };
  });
};
