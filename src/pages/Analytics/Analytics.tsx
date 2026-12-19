import { useState } from "react";
import useTransactions from "../../hooks/useTransactions";
import s from "./Analytics.module.css";
import dayjs from "dayjs";
import type { CategoriesTotal, Period } from "../../types/Analytics";
import { getAllMonthlyTotals, getMonthlyTotals } from "../../helpers/getMonthlyTotals";
import BalanceLineChart from "./components/Charts/BalanceLineChart/BalanceLineChart";
import CategoriesPieChart from "./components/Charts/CategoriesPieChart/CategoriesPieChart";
import TransactionsBarChart from "./components/Charts/TransactionsBarChart/TransactionsBarChart";
import type { TransactionType } from "../../types/Transactions";
import SavingsRateBarChart from "./components/Charts/SavingsRateBarChart/SavingsRateBarChart";
import MonthCompare from "./components/MonthCompare/MonthCompare";
import AnalyticsSkeleton from "./components/Skeletons/AnalyticsSkeleton";
import ErrorState from "../../features/components/ErrorState/ErrorState";

const Analytics = () => {
  const { transactions, isTransactionsLoading, refetchTransactions } = useTransactions();

  const [isRetry, setIsRetry] = useState(false);

  const [period, setPeriod] = useState<Period>(6);

  const handleRefetch = async () => {
    if (isRetry) return;

    setIsRetry(true);

    try {
      await refetchTransactions();
    } finally {
      setIsRetry(false);
    }
  };

  if (isTransactionsLoading && !isRetry) return <AnalyticsSkeleton />;

  if (!transactions)
    return (
      <ErrorState
        title="Dashboard unavailable"
        onRefetch={handleRefetch}
        isRefetching={isRetry}
      />
    );
  const currMonth = dayjs();

  const startDate = currMonth
    .subtract(period - 1, "month")
    .startOf("month")
    .format("YYYY-MM-DD");

  const endDate = currMonth.endOf("month").format("YYYY-MM-DD");

  const periodTransactions = transactions.filter(
    (t) => t.date >= startDate && t.date <= endDate,
  );

  const categoriesWithAmount = (type: TransactionType): CategoriesTotal[] => {
    const categories = periodTransactions.reduce<Record<string, number>>((acc, curr) => {
      if (curr.type !== type) return acc;

      if (acc[curr.category] === undefined) acc[curr.category] = 0;

      acc[curr.category] += curr.amount;

      return acc;
    }, Object.create(null));

    return Object.entries(categories).map(([category, amount]) => {
      return { category, amount };
    });
  };

  const categoriesTotalExpense = categoriesWithAmount("expense");
  const categoriesTotalIncome = categoriesWithAmount("income");

  const monthlyTotals = getMonthlyTotals(periodTransactions, period, currMonth);
  const allMonthlyTotals = getAllMonthlyTotals(transactions);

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
        <CategoriesPieChart
          categoriesTotalExpense={categoriesTotalExpense}
          categoriesTotalIncome={categoriesTotalIncome}
        />
      </div>
      <SavingsRateBarChart monthlyTotals={monthlyTotals} />
      <MonthCompare allMonthlyTotals={allMonthlyTotals} />
    </div>
  );
};

export default Analytics;
