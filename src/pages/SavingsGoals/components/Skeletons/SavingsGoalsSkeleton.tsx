import Skeleton from "../../../../features/components/Skeleton/Skeleton";
import GoalCardsSkeleton from "./GoalCardsSkeleton/GoalCardsSkeleton";
import GoalDetailsSkeleton from "./GoalDetailsSkeleton/GoalDetailsSkeleton";
import GoalsListSkeleton from "./GoalsListSkeleton/GoalsListSkeleton";
import s from "../../SavingsGoals.module.css";

const SavingsGoalsSkeleton = () => {
  return (
    <div className={s.goals} aria-busy="true">
      <div className={s.header}>
        <h2 className={s.title}>Savings Goals</h2>
        <Skeleton width={110} height={40} borderRadius={14} />
      </div>

      <div className={s.cards}>
        <GoalCardsSkeleton />
      </div>

      <div className={s.content}>
        <GoalsListSkeleton />
        <GoalDetailsSkeleton />
      </div>
    </div>
  );
};

export default SavingsGoalsSkeleton;
