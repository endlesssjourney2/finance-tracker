import dayjs, { type Dayjs } from "dayjs";
import type { MonthlyTotal, Period } from "../types/Analytics";
import type { Transactions } from "../types/Transactions";

export const getMonthlyTotals = (
  periodTransactions: Transactions,
  period: Period,
  currentMonth: Dayjs,
): MonthlyTotal[] => {
  return Array.from({ length: period }, (_, i) => {
    const month = currentMonth.subtract(period - 1 - i, "month");

    const totals = periodTransactions.reduce(
      (acc, curr) => {
        if (!dayjs(curr.date).isSame(month, "month")) return acc;

        curr.type === "expense"
          ? (acc.expense += curr.amount)
          : (acc.income += curr.amount);

        return acc;
      },
      { income: 0, expense: 0 },
    );

    return {
      date: month.format("MMM YY"),
      ...totals,
    };
  });
};
