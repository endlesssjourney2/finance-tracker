import type { FC } from "react";
import s from "../Card.module.css";
import { IconTrendingUp } from "@tabler/icons-react";

type Props = {
  totalIncome: string;
};

const TotalIncome: FC<Props> = ({ totalIncome }) => {
  return (
    <div className={s.card}>
      <span className={s.top}>
        <span>Total Income</span>
        <div className={s.incomeIcon}>
          <IconTrendingUp size={22} />
        </div>
      </span>
      <span className={`${s.amount} ${s.income}`}>{totalIncome}</span>
      <span className={s.bottom}>All time</span>
    </div>
  );
};

export default TotalIncome;
