import s from "./Income.module.css";
import useTransactions from "../../../hooks/useTransactions";
import TransactionForm from "../components/TransactionForm/TransactionForm";
import TransactionsList from "../components/TransactionsList/TransactionsList";

const Income = () => {
  const {
    addNewTransaction,
    addNewTransactionLoading,
    transactions,
    isTransactionsLoading,
    removeTransaction,
    removeTransactionLoading,
    updateTransaction,
    updateTransactionLoading,
  } = useTransactions("income");

  return (
    <div className={s.income}>
      <TransactionForm
        onAdd={addNewTransaction}
        type="income"
        loading={addNewTransactionLoading}
      />
      <TransactionsList
        type="income"
        transactions={transactions}
        isTransactionsLoading={isTransactionsLoading}
        removeTransaction={removeTransaction}
        removeTransactionLoading={removeTransactionLoading}
        updateTransaction={updateTransaction}
        updateTransactionLoading={updateTransactionLoading}
      />
    </div>
  );
};

export default Income;
