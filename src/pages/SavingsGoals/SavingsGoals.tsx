import { useState } from "react";
import useSavingsGoals from "../../hooks/useSavingsGoals";
import AddGoalModal from "./components/AddGoalModal/AddGoalModal";
import ActiveGoals from "./components/Cards/ActiveGoals/ActiveGoals";
import CompletedGoals from "./components/Cards/CompletedGoals/CompletedGoals";
import TotalSaved from "./components/Cards/TotalSaved/TotalSaved";
import s from "./SavingsGoals.module.css";
import GoalsList from "./components/GoalsList/GoalsList";
import GoalDetails from "./components/GoalDetails/GoalDetails";
import SavingsGoalsSkeleton from "./components/Skeletons/SavingsGoalsSkeleton";

const SavingsGoals = () => {
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  const {
    savingsGoals,
    isGoalsLoading,
    addNewSavingGoal,
    isAddNewSavingGoalLoading,
    changeSavingGoalAmount,
    isChangeSavingGoalAmountLoading,
    updateSavingGoal,
    isUpdateSavingGoalLoading,
    removeSavingGoal,
    isRemoveSavingGoalLoading,
  } = useSavingsGoals();

  if (isGoalsLoading) {
    return <SavingsGoalsSkeleton />;
  }

  if (!savingsGoals) return <div className={s.status}>Savings Goals unavailable</div>;

  const selectedGoal =
    savingsGoals.find((g) => g.id === selectedGoalId) ?? savingsGoals[0];

  const totalSaved = savingsGoals.reduce((acc, curr) => acc + curr.current_amount, 0);

  const completedGoals = savingsGoals.filter(
    (v) => v.target_amount <= v.current_amount,
  ).length;

  const activeGoals = savingsGoals.filter(
    (v) => v.target_amount > v.current_amount,
  ).length;

  return (
    <div className={s.goals}>
      <div className={s.header}>
        <h2 className={s.title}>Savings Goals</h2>
        <AddGoalModal onAdd={addNewSavingGoal} loading={isAddNewSavingGoalLoading} />
      </div>
      <div className={s.cards}>
        <TotalSaved totalSaved={totalSaved} />
        <ActiveGoals activeGoals={activeGoals} />
        <CompletedGoals completedGoals={completedGoals} />
      </div>
      <div className={s.content}>
        <GoalsList
          savingGoals={savingsGoals}
          selectedGoalId={selectedGoal?.id ?? null}
          setSelectedGoalId={setSelectedGoalId}
        />
        {selectedGoal && (
          <GoalDetails
            key={selectedGoal.id}
            goal={selectedGoal}
            changeAmount={changeSavingGoalAmount}
            changeAmountLoading={isChangeSavingGoalAmountLoading}
            updateGoal={updateSavingGoal}
            updateGoalLoading={isUpdateSavingGoalLoading}
            removeGoal={removeSavingGoal}
            removeGoalLoading={isRemoveSavingGoalLoading}
          />
        )}
      </div>
    </div>
  );
};

export default SavingsGoals;
