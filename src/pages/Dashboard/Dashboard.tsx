import dayjs from "dayjs";
import useTransactions from "../../hooks/useTransactions";
import s from "./Dashboard.module.css";
import TotalBalance from "./components/Cards/TotalBalance/TotalBalance";
import TotalIncome from "./components/Cards/TotalIncome/TotalIncome";
import TotalExpense from "./components/Cards/TotalExpense/TotalExpense";
import TotalMonthly from "./components/TotalMonthly/TotalMonthly";
import RecentTransactions from "./components/RecentTransactions/RecentTransactions";
import AddTransactionModal from "../../features/components/AddTransactionModal/AddTransactionModal";
import DashboardSkeleton from "./components/Skeletons/DashboardSkeleton";
import ErrorState from "../../features/components/ErrorState/ErrorState";
import { useState } from "react";
import useProfile from "../../hooks/useProfile";

const Dashboard = () => {
  const { profile } = useProfile();

  const {
    transactions,
    refetchTransactions,
    isTransactionsLoading,
    addNewTransaction,
    addNewTransactionLoading,
  } = useTransactions();

  const [isRetry, setIsRetry] = useState(false);

  const handleRefetch = async () => {
    if (isRetry) return;

    setIsRetry(true);

    try {
      await refetchTransactions();
    } finally {
      setIsRetry(false);
    }
  };

  if (isTransactionsLoading && !isRetry) return <DashboardSkeleton />;

  if (!transactions)
    return (
      <ErrorState
        title="Dashboard unavailable"
        onRefetch={handleRefetch}
        isRefetching={isRetry}
      />
    );

  const transactionsTotal = transactions.reduce(
    (acc, curr) => {
      curr.type === "expense"
        ? (acc.expenses += curr.amount)
        : (acc.income += curr.amount);

      return acc;
    },
    { expenses: 0, income: 0 },
  );

  const currentMonth = dayjs();

  const monthTotal = transactions.reduce(
    (acc, curr) => {
      if (!dayjs(curr.date).isSame(currentMonth, "month")) return acc;

      curr.type === "expense"
        ? (acc.expenses += curr.amount)
        : (acc.income += curr.amount);

      return acc;
    },
    { expenses: 0, income: 0 },
  );

  const totalBalance = Number(
    (transactionsTotal.income - transactionsTotal.expenses).toFixed(2),
  );

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className={s.main}>
      <div className={s.header}>
        <h2 className={s.title}>Overview</h2>
        {profile && (
          <AddTransactionModal
            onAdd={addNewTransaction}
            loading={addNewTransactionLoading}
            defaultCurrency={profile.default_currency}
          />
        )}
      </div>
      <div className={s.cards}>
        <TotalBalance totalBalance={totalBalance} />
        <TotalIncome totalIncome={transactionsTotal.income} />
        <TotalExpense totalExpense={transactionsTotal.expenses} />
      </div>
      <TotalMonthly
        expense={monthTotal.expenses}
        income={monthTotal.income}
        month={currentMonth.format("MMMM YYYY")}
      />
      <RecentTransactions transactions={recentTransactions} />
    </div>
  );
};

export default Dashboard;
