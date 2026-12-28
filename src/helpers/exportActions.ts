import dayjs from "dayjs";
import type { Transactions, TransactionType } from "../types/Transactions";
import Papa from "papaparse";

const transactionsToCsv = (transactions: Transactions) => {
  return Papa.unparse(transactions, {
    columns: [
      "type",
      "title",
      "amount",
      "currency",
      "description",
      "category",
      "date",
      "created_at",
      "updated_at",
    ],
  });
};

export const downloadCsv = (transactions: Transactions, type?: TransactionType) => {
  if (transactions.length === 0) return;

  const csv = transactionsToCsv(transactions);

  if (!csv) return;

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  const today = dayjs().format("YYYY-MM-DD");

  const downloadLink = type
    ? `${type}-${today}-transactions.csv`
    : `${today}-transactions.csv`;

  link.download = downloadLink;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
};
