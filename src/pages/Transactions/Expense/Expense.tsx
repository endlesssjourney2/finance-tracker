import { useState } from "react";
import useTransactions from "../../../hooks/useTransactions";
import TransactionForm from "../components/TransactionForm/TransactionForm";
import TransactionsList from "../components/TransactionsList/TransactionsList";
import s from "./Expense.module.css";
import useProfile from "../../../hooks/useProfile";

const Expense = () => {
  const { profile } = useProfile();

  const {
    addNewTransaction,
    addNewTransactionLoading,
    transactions,
    isTransactionsLoading,
    removeTransaction,
    removeTransactionLoading,
    updateTransaction,
    updateTransactionLoading,
    refetchTransactions,
  } = useTransactions("expense");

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

  return (
    <div className={s.expense}>
      {profile && (
        <TransactionForm
          onAdd={addNewTransaction}
          type="expense"
          loading={addNewTransactionLoading}
          defaultCurrency={profile.default_currency}
        />
      )}
      <TransactionsList
        type="expense"
        transactions={transactions}
        isTransactionsLoading={isTransactionsLoading}
        removeTransaction={removeTransaction}
        removeTransactionLoading={removeTransactionLoading}
        updateTransaction={updateTransaction}
        updateTransactionLoading={updateTransactionLoading}
        transactionsRefetch={handleRefetch}
        isTransactionsRefetching={isRetry}
      />
    </div>
  );
};

export default Expense;
