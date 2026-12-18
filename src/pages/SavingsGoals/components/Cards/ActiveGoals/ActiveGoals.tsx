import type { FC } from "react";
import s from "../Cards.module.css";
import { IconProgress } from "@tabler/icons-react";

type Props = {
  activeGoals: number;
};

const ActiveGoals: FC<Props> = ({ activeGoals }) => {
  return (
    <div className={s.card}>
      <div className={s.top}>
        <span>Active goals</span>
        <div className={s.icon}>
          <IconProgress size={22} />
        </div>
      </div>
      <span className={s.amount}>{activeGoals}</span>
    </div>
  );
};

export default ActiveGoals;
