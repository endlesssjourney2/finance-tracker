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
import ErrorState from "../../features/components/ErrorState/ErrorState";
import useProfile from "../../hooks/useProfile";
import type { TotalSavedType } from "../../types/Currency";

const SavingsGoals = () => {
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  const { profile } = useProfile();

  const {
    savingsGoals,
    isGoalsLoading,
    refetchGoals,
    addNewSavingGoal,
    isAddNewSavingGoalLoading,
    changeSavingGoalAmount,
    isChangeSavingGoalAmountLoading,
    updateSavingGoal,
    isUpdateSavingGoalLoading,
    removeSavingGoal,
    isRemoveSavingGoalLoading,
  } = useSavingsGoals();

  const [isRetry, setIsRetry] = useState(false);

  const handleRefetch = async () => {
    if (isRetry) return;

    setIsRetry(true);

    try {
      await refetchGoals();
    } finally {
      setIsRetry(false);
    }
  };

  if (isGoalsLoading && !isRetry) {
    return <SavingsGoalsSkeleton />;
  }

  if (!savingsGoals)
    return (
      <ErrorState
        title="Savings Goals unavailable"
        onRefetch={handleRefetch}
        isRefetching={isRetry}
      />
    );

  const selectedGoal =
    savingsGoals.find((g) => g.id === selectedGoalId) ?? savingsGoals[0];

  const totalSaved = savingsGoals.reduce<TotalSavedType>((acc, curr) => {
    if (acc[curr.currency] === undefined) {
      acc[curr.currency] = 0;
    }
    acc[curr.currency] += curr.current_amount;

    return acc;
  }, Object.create(null));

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
        {profile && (
          <AddGoalModal
            onAdd={addNewSavingGoal}
            loading={isAddNewSavingGoalLoading}
            defaultCurrency={profile.default_currency}
          />
        )}
      </div>
      <div className={s.cards}>
        <TotalSaved totalSaved={totalSaved} />
        <ActiveGoals activeGoals={activeGoals} />
        <CompletedGoals completedGoals={completedGoals} />
      </div>
      <div className={s.content}>
        {savingsGoals.length > 0 && (
          <>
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
          </>
        )}
      </div>
    </div>
  );
};

export default SavingsGoals;
