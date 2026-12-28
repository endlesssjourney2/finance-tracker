import type { FC } from "react";
import type { SavingsGoals } from "../../../../types/SavingsGoals";
import s from "./GoalsList.module.css";
import { IconCircleCheck } from "@tabler/icons-react";
import { formatCurrency } from "../../../../helpers/formatCurrency";

type Props = {
  savingGoals: SavingsGoals;
  selectedGoalId: string | null;
  setSelectedGoalId: (id: string) => void;
};

const GoalsList: FC<Props> = ({ savingGoals, selectedGoalId, setSelectedGoalId }) => {
  return (
    <div className={s.container}>
      <div className={s.header}>
        <h2 className={s.title}>Your goals</h2>
        <span className={s.count}>{savingGoals.length}</span>
      </div>
      <div className={s.list}>
        {savingGoals.map((g) => {
          const progress = (g.current_amount / g.target_amount) * 100;
          const isCompleted = g.current_amount >= g.target_amount;
          const isSelected = g.id === selectedGoalId;

          return (
            <button
              key={g.id}
              type="button"
              className={`${s.item} ${isSelected ? s.active : ""}`}
              onClick={() => setSelectedGoalId(g.id)}
            >
              <div className={s.itemHeader}>
                <span className={s.goalTitle}>{g.title}</span>

                {isCompleted && <IconCircleCheck size={18} className={s.completedIcon} />}
              </div>

              <div className={s.info}>
                <span className={s.amount}>
                  {formatCurrency(g.current_amount, g.currency)} /{" "}
                  {formatCurrency(g.target_amount, g.currency)}
                </span>
                <span className={s.percent}>{progress.toFixed(1)}%</span>
              </div>

              <div className={s.progressContainer}>
                <div
                  className={s.progress}
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
            </button>
          );
        })}
        {savingGoals.length === 0 && <p className={s.empty}>No savings goals yet</p>}
      </div>
    </div>
  );
};

export default GoalsList;
