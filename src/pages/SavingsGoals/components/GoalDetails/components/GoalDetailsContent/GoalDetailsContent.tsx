import type { FC } from "react";
import type { SavingsGoal } from "../../../../../../types/SavingsGoals";
import s from "./GoalDetailsContent.module.css";
import { IconCircleCheck } from "@tabler/icons-react";

type Props = {
  goal: SavingsGoal;
};

const GoalDetailsContent: FC<Props> = ({ goal }) => {
  const progress = (goal.current_amount / goal.target_amount) * 100;

  const remaining = Math.max(goal.target_amount - goal.current_amount, 0);

  const isCompleted = goal.current_amount >= goal.target_amount;

  return (
    <div className={s.content}>
      <div className={s.amounts}>
        <span className={s.currentAmount}>{goal.current_amount.toFixed(2)}</span>
        <span className={s.targetAmount}>/ {goal.target_amount.toFixed(2)}</span>
      </div>

      <div className={s.progressInfo}>
        <span>Progress</span>
        <span className={s.percent}>{progress.toFixed(1)}%</span>
      </div>

      <div className={s.progressContainer}>
        <div className={s.progress} style={{ width: `${Math.min(progress, 100)}%` }} />
      </div>

      <div className={s.remaining}>
        <span>Remaining amount</span>
        <span>{remaining.toFixed(2)}</span>
      </div>

      {isCompleted && (
        <div className={s.completed}>
          <IconCircleCheck size={18} />
          Goal completed
        </div>
      )}
    </div>
  );
};

export default GoalDetailsContent;
