import useTransactions from "../../../hooks/useTransactions";
import TransactionForm from "../components/TransactionForm/TransactionForm";
import s from "./Expense.module.css";

const Expense = () => {
  const { addNewTransaction, addNewTransactionLoading } = useTransactions("expense");

  return (
    <div className={s.expense}>
      <TransactionForm
        onAdd={addNewTransaction}
        type="expense"
        loading={addNewTransactionLoading}
      />
    </div>
  );
};

export default Expense;
