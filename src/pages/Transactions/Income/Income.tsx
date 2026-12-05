import s from "./Income.module.css";
import useTransactions from "../../../hooks/useTransactions";
import TransactionForm from "../components/TransactionForm/TransactionForm";

const Income = () => {
  const { addNewTransaction, addNewTransactionLoading } = useTransactions("income");

  return (
    <div className={s.income}>
      <TransactionForm
        onAdd={addNewTransaction}
        type="income"
        loading={addNewTransactionLoading}
      />
    </div>
  );
};

export default Income;
