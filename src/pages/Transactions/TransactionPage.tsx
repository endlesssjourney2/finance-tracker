import { type FC } from "react";
import useProfile from "../../hooks/useProfile";
import useTransactions from "../../hooks/useTransactions";
import s from "./TransactionPage.module.css";
import TransactionForm from "./components/TransactionForm/TransactionForm";
import TransactionsList from "./components/TransactionsList/TransactionsList";
import type { TransactionType } from "../../types/Transactions";
import useRetry from "../../hooks/useRetry";

type Props = {
  type: TransactionType;
};

const TransactionPage: FC<Props> = ({ type }) => {
  const { profile } = useProfile();

  const {
    addNewTransaction,
    isAddNewTransactionLoading,
    transactions,
    isTransactionsLoading,
    removeTransaction,
    isRemoveTransactionLoading,
    updateTransaction,
    isUpdateTransactionLoading,
    refetchTransactions,
  } = useTransactions(type);

  const { isRetry, handleRefetch } = useRetry(refetchTransactions);

  return (
    <div className={s.container}>
      {profile && (
        <TransactionForm
          onAdd={addNewTransaction}
          type={type}
          loading={isAddNewTransactionLoading}
          defaultCurrency={profile.default_currency}
        />
      )}

      <TransactionsList
        type={type}
        transactions={transactions}
        isTransactionsLoading={isTransactionsLoading}
        removeTransaction={removeTransaction}
        removeTransactionLoading={isRemoveTransactionLoading}
        updateTransaction={updateTransaction}
        updateTransactionLoading={isUpdateTransactionLoading}
        transactionsRefetch={handleRefetch}
        isTransactionsRefetching={isRetry}
      />
    </div>
  );
};

export default TransactionPage;
