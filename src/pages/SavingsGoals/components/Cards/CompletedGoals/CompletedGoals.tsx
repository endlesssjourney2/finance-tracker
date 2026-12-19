import type { FC } from "react";
import s from "../Cards.module.css";
import { IconCircleCheck } from "@tabler/icons-react";

type Props = {
  completedGoals: number;
};

const CompletedGoals: FC<Props> = ({ completedGoals }) => {
  return (
    <div className={s.card}>
      <div className={s.top}>
        <span>Completed goals</span>
        <div className={`${s.completedIcon} ${s.icon}`}>
          <IconCircleCheck size={22} />
        </div>
      </div>
      <span className={s.completed}>{completedGoals}</span>
    </div>
  );
};

export default CompletedGoals;
