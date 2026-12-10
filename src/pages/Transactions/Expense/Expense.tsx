import useTransactions from "../../../hooks/useTransactions";
import TransactionForm from "../components/TransactionForm/TransactionForm";
import TransactionsList from "../components/TransactionsList/TransactionsList";
import s from "./Expense.module.css";

const Expense = () => {
  const {
    addNewTransaction,
    addNewTransactionLoading,
    transactions,
    isTransactionsLoading,
    removeTransaction,
    removeTransactionLoading,
    updateTransaction,
    updateTransactionLoading,
  } = useTransactions("expense");

  return (
    <div className={s.expense}>
      <TransactionForm
        onAdd={addNewTransaction}
        type="expense"
        loading={addNewTransactionLoading}
      />
      <TransactionsList
        type="expense"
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

export default Expense;
