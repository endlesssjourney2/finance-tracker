import dayjs, { type Dayjs } from "dayjs";
import type { AllMonthTotals, MonthlyTotal, Period } from "../types/Analytics";
import type { Transactions } from "../types/Transactions";

export const getMonthlyTotals = (
  periodTransactions: Transactions,
  period: Period,
  currentMonth: Dayjs,
): MonthlyTotal[] => {
  if (periodTransactions.length === 0) return [];

  return Array.from({ length: period }, (_, i) => {
    const month = currentMonth.subtract(period - 1 - i, "month");

    const totals = periodTransactions.reduce(
      (acc, curr) => {
        if (!dayjs(curr.date).isSame(month, "month")) return acc;

        acc[curr.type] += curr.amount;

        // if (curr.type === "expense") {
        //   acc.expense += curr.amount;
        // } else {
        //   acc.income += curr.amount;
        // }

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

export const getAllMonthlyTotals = (transactions: Transactions): MonthlyTotal[] => {
  const monthTransactions = transactions.reduce<AllMonthTotals>((acc, curr) => {
    const month = dayjs(curr.date).format("YYYY-MM");

    if (acc[month] === undefined) {
      acc[month] = { income: 0, expense: 0 };
    }

    acc[month][curr.type] += curr.amount;

    // if (curr.type === "expense") {
    //   acc[month].expense += curr.amount;
    // } else {
    //   acc[month].income += curr.amount;
    // }

    return acc;
  }, Object.create(null));

  return Object.entries(monthTransactions).map(([date, totals]) => {
    return {
      date: dayjs(date).format("YYYY MMM"),
      ...totals,
    };
  });
};
