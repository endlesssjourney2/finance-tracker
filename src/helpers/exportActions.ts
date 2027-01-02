import dayjs from "dayjs";
import type { Transactions, TransactionType } from "../types/Transactions";
import Papa from "papaparse";

const downloadFile = (blob: Blob, extension: "json" | "csv", type?: TransactionType) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const today = dayjs().format("YYYY-MM-DD");

  const downloadLink =
    extension !== "json"
      ? type
        ? `${type}-${today}-transactions.csv`
        : `${today}-transactions.csv`
      : type
        ? `${type}-${today}-transactions.json`
        : `${today}-transactions.json`;

  link.href = url;
  link.download = downloadLink;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
};

const transactionsToCsv = (transactions: Transactions) => {
  return Papa.unparse(transactions, {
    columns: ["type", "title", "amount", "currency", "description", "category", "date"],
  });
};

export const downloadCsv = (transactions: Transactions, type?: TransactionType) => {
  if (transactions.length === 0) return;

  const csv = transactionsToCsv(transactions);

  if (!csv) return;

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8",
  });

  downloadFile(blob, "csv", type);
};

export const downloadJson = (transactions: Transactions, type?: TransactionType) => {
  if (transactions.length === 0) return;

  const today = dayjs().format("YYYY-MM-DD");

  const data = {
    info: {
      instructions: "Use this JSON structure to import your transactions.",
      title: "Required. Cannot be empty.",
      description: "Enter a description or use null.",
      type: "Allowed values: income, expense.",
      amount: "Must be a positive number with up to two decimal places.",
      currency: "Allowed values: PLN, EUR, USD.",
      date: "Required format: YYYY-MM-DD. (e.g. 2026-01-01)",
      category: `Categories are matched by name and transaction type. Unknown categories are assigned to Other.`,
      warning: `Importing the same file multiple times will create duplicate transactions.`,
    },
    exportedAt: today,
    transactions: transactions.map((t) => ({
      type: t.type,
      title: t.title,
      amount: t.amount,
      currency: t.currency,
      description: t.description,
      category: t.category,
      date: t.date,
    })),
  };

  const json = JSON.stringify(data, null, 2);

  const blob = new Blob([json], {
    type: "application/json;charset=utf-8",
  });

  downloadFile(blob, "json", type);
};
