import dayjs from "dayjs";
import { describe, expect, test } from "vitest";
import { getAllMonthlyTotals, getMonthlyTotals } from "../helpers/getMonthlyTotals";
import type { Transaction } from "../types/Transactions";

type TestTransaction = Pick<Transaction, "date" | "type" | "amount">;

const createTransactions = (items: TestTransaction[]): Transaction[] =>
  items.map((item, index) => ({
    id: String(index + 1),
    user_id: "test-1",
    title: "Test",
    description: null,
    category: "Other",
    category_id: `${item.type}-other`,
    currency: "PLN",
    created_at: item.date,
    updated_at: item.date,
    ...item,
  }));

const transactions = createTransactions([
  { date: "2026-10-10", type: "income", amount: 10 },
  { date: "2026-11-15", type: "expense", amount: 50 },
  { date: "2026-11-05", type: "income", amount: 200 },
  { date: "2027-01-01", type: "expense", amount: 0.2 },
  { date: "2027-01-01", type: "income", amount: 0.3 },
  { date: "2027-01-31", type: "expense", amount: 0.1 },
]);

describe("getMonthlyTotals", () => {
  const currentMonth = dayjs("2027-01-01");

  test("returns an empty array when there are no transactions", () => {
    const result = getMonthlyTotals([], 3, currentMonth);
    expect(result).toEqual([]);
  });

  test("returns correct monthly totals for the last 3 months", () => {
    const result = getMonthlyTotals(transactions, 3, currentMonth);
    expect(result).toEqual([
      { date: "Nov 26", income: 200, expense: 50 },
      { date: "Dec 26", income: 0, expense: 0 },
      { date: "Jan 27", income: 0.3, expense: 0.3 },
    ]);
  });

  test("returns six months in order across the year boundary", () => {
    const data = createTransactions([
      { date: "2027-01-01", type: "expense", amount: 40 },
      { date: "2027-01-01", type: "income", amount: 40 },
      { date: "2026-08-20", type: "income", amount: 300 },
    ]);

    const result = getMonthlyTotals(data, 6, currentMonth);
    expect(result).toEqual([
      { date: "Aug 26", income: 300, expense: 0 },
      { date: "Sep 26", income: 0, expense: 0 },
      { date: "Oct 26", income: 0, expense: 0 },
      { date: "Nov 26", income: 0, expense: 0 },
      { date: "Dec 26", income: 0, expense: 0 },
      { date: "Jan 27", income: 40, expense: 40 },
    ]);
  });
});

describe("getAllMonthlyTotals", () => {
  test("returns an empty array when there are no transactions", () => {
    const result = getAllMonthlyTotals([]);
    expect(result).toEqual([]);
  });

  test("returns correct monthly totals for all months with transactions", () => {
    const result = getAllMonthlyTotals(transactions);
    expect(result).toEqual([
      { date: "2026 Oct", income: 10, expense: 0 },
      { date: "2026 Nov", income: 200, expense: 50 },
      { date: "2027 Jan", income: 0.3, expense: 0.3 },
    ]);
  });

  test("same month in different years", () => {
    const data = createTransactions([
      { date: "2027-01-01", type: "income", amount: 200 },
      { date: "2026-01-01", type: "income", amount: 100 },
      { date: "2027-01-01", type: "income", amount: 50 },
    ]);

    const result = getAllMonthlyTotals(data);

    expect(result).toEqual([
      { date: "2027 Jan", income: 250, expense: 0 },
      { date: "2026 Jan", income: 100, expense: 0 },
    ]);
  });
});
