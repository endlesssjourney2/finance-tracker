import s from "./Income.module.css";
import useTransactions from "../../../hooks/useTransactions";
import TransactionForm from "../components/TransactionForm/TransactionForm";
import TransactionsList from "../components/TransactionsList/TransactionsList";
import { useState } from "react";
import useProfile from "../../../hooks/useProfile";

const Income = () => {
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
  } = useTransactions("income");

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
    <div className={s.income}>
      {profile && (
        <TransactionForm
          onAdd={addNewTransaction}
          type="income"
          loading={addNewTransactionLoading}
          defaultCurrency={profile.default_currency}
        />
      )}

      <TransactionsList
        type="income"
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

export default Income;
