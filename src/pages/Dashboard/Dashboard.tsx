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
import CurrencySelect from "../../features/components/CurrencySelect/CurrencySelect";
import type { Currency } from "../../types/Currency";
import { formatCurrency } from "../../helpers/formatCurrency";
import { addAmounts, subtractAmounts } from "../../helpers/money";
import useRetry from "../../hooks/useRetry";

const Dashboard = () => {
  const { profile } = useProfile();

  const {
    transactions,
    refetchTransactions,
    isTransactionsLoading,
    addNewTransaction,
    isAddNewTransactionLoading,
  } = useTransactions();

  const { isRetry, handleRefetch } = useRetry(refetchTransactions);

  const [selectedCurrency, setSelectedCurrency] = useState<Currency | null>(null);
  const currency = selectedCurrency ?? profile?.default_currency ?? "PLN";

  if (isTransactionsLoading && !isRetry) return <DashboardSkeleton />;

  if (!transactions)
    return (
      <ErrorState
        title="Dashboard unavailable"
        onRefetch={handleRefetch}
        isRefetching={isRetry}
      />
    );

  const filteredTransactions = transactions.filter((t) => t.currency === currency);

  const transactionsTotal = filteredTransactions.reduce(
    (acc, curr) => {
      acc[curr.type] = addAmounts(acc[curr.type], curr.amount);
      return acc;
    },
    { expense: 0, income: 0 },
  );

  const currentMonth = dayjs();

  const monthTotal = filteredTransactions.reduce(
    (acc, curr) => {
      if (!dayjs(curr.date).isSame(currentMonth, "month")) return acc;

      acc[curr.type] = addAmounts(acc[curr.type], curr.amount);

      return acc;
    },
    { expense: 0, income: 0 },
  );

  const totalBalance = formatCurrency(
    subtractAmounts(transactionsTotal.income, transactionsTotal.expense),
    currency,
  );

  const totalIncome = formatCurrency(transactionsTotal.income, currency);

  const totalExpense = formatCurrency(transactionsTotal.expense, currency);

  const recentTransactions = filteredTransactions.slice(0, 5);

  return (
    <div className={s.main}>
      <div className={s.header}>
        <h2 className={s.title}>Overview</h2>
        <div className={s.right}>
          <CurrencySelect
            value={currency}
            onChange={setSelectedCurrency}
            disabled={isTransactionsLoading}
            className={s.select}
          />
          {profile && (
            <AddTransactionModal
              onAdd={addNewTransaction}
              loading={isAddNewTransactionLoading}
              defaultCurrency={currency}
            />
          )}
        </div>
      </div>
      <div className={s.cards}>
        <TotalBalance totalBalance={totalBalance} />
        <TotalIncome totalIncome={totalIncome} />
        <TotalExpense totalExpense={totalExpense} />
      </div>
      <TotalMonthly
        expense={monthTotal.expense}
        income={monthTotal.income}
        month={currentMonth.format("MMMM YYYY")}
        currency={currency}
      />
      <RecentTransactions transactions={recentTransactions} />
    </div>
  );
};

export default Dashboard;
