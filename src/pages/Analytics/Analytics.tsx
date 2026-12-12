import { useState } from "react";
import useTransactions from "../../hooks/useTransactions";
import s from "./Analytics.module.css";
import dayjs from "dayjs";
import type { Period } from "../../types/Analytics";
import { getMonthlyTotals } from "../../helpers/getMonthlyTotals";
import BalanceLineChart from "./components/Charts/BalanceLineChart/BalanceLineChart";
import CategoriesPieChart from "./components/Charts/CategoriesPieChart/CategoriesPieChart";
import TransactionsBarChart from "./components/Charts/TransactionsBarChart/TransactionsBarChart";

const Analytics = () => {
  const { transactions } = useTransactions();

  const [period, setPeriod] = useState<Period>(6);

  if (!transactions) return;

  const currMonth = dayjs();

  const startDate = currMonth
    .subtract(period - 1, "month")
    .startOf("month")
    .format("YYYY-MM-DD");

  const endDate = currMonth.endOf("month").format("YYYY-MM-DD");

  const periodTransactions = transactions.filter(
    (t) => t.date >= startDate && t.date <= endDate,
  );

  const categoriesWithAmount = periodTransactions.reduce<Record<string, number>>(
    (acc, curr) => {
      if (curr.type !== "expense") return acc;

      if (acc[curr.category] !== undefined) {
        acc[curr.category] += curr.amount;
      } else {
        acc[curr.category] = curr.amount;
      }
      return acc;
    },
    Object.create(null),
  );

  const categoriesTotal = Object.entries(categoriesWithAmount).map(
    ([category, amount]) => {
      return { category, amount };
    },
  );

  const monthlyTotals = getMonthlyTotals(periodTransactions, period, currMonth);

  return (
    <div className={s.analytics}>
      <div className={s.header}>
        <h2 className={s.title}>Analytics</h2>
        <select
          className={s.select}
          value={period}
          onChange={(e) => setPeriod(Number(e.target.value) as Period)}
        >
          <option value={3}>Last 3 months</option>
          <option value={6}>Last 6 months</option>
          <option value={9}>Last 9 months</option>
          <option value={12}>Last 12 months</option>
        </select>
      </div>
      <TransactionsBarChart monthlyTotals={monthlyTotals} />
      <div className={s.charts}>
        <BalanceLineChart monthlyTotals={monthlyTotals} />
        <CategoriesPieChart categoriesTotal={categoriesTotal} />
      </div>
    </div>
  );
};

export default Analytics;
