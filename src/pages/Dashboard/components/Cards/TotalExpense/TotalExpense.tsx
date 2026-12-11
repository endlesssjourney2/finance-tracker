import type { FC } from "react";
import s from "../Card.module.css";
import { IconTrendingDown } from "@tabler/icons-react";

type Props = {
  totalExpense: number;
};

const TotalExpense: FC<Props> = ({ totalExpense }) => {
  return (
    <div className={s.card}>
      <span className={s.top}>
        <span>Total Expense</span>
        <div className={s.expenseIcon}>
          <IconTrendingDown size={22} />
        </div>
      </span>
      <span className={`${s.amount} ${s.expense}`}>{totalExpense.toFixed(2)}</span>
      <span className={s.bottom}>All time</span>
    </div>
  );
};

export default TotalExpense;
