import type { FC } from "react";
import type { SavingsGoal } from "../../../../../../types/SavingsGoals";
import s from "./GoalDetailsContent.module.css";
import { IconCircleCheck } from "@tabler/icons-react";
import { formatCurrency } from "../../../../../../helpers/formatCurrency";
import { subtractAmounts } from "../../../../../../helpers/money";

type Props = {
  goal: SavingsGoal;
};

const GoalDetailsContent: FC<Props> = ({ goal }) => {
  const progress = (goal.current_amount / goal.target_amount) * 100;

  const remaining = Math.max(subtractAmounts(goal.target_amount, goal.current_amount), 0);

  const isCompleted = goal.current_amount >= goal.target_amount;

  return (
    <div className={s.content}>
      <div className={s.amounts}>
        <span className={s.currentAmount}>
          {formatCurrency(goal.current_amount, goal.currency)}
        </span>
        <span className={s.targetAmount}>
          / {formatCurrency(goal.target_amount, goal.currency)}
        </span>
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
        <span>{formatCurrency(remaining, goal.currency)}</span>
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
