import { type FC } from "react";
import type {
  ChangeSavingGoalAmountParams,
  SavingsGoal,
  UpdateSavingGoalPayloadParams,
} from "../../../../types/SavingsGoals";
import s from "./GoalDetails.module.css";
import GoalDetailsHeader from "./components/GoalDetailsHeader/GoalDetailsHeader";
import GoalDetailsContent from "./components/GoalDetailsContent/GoalDetailsContent";
import GoalDetailsForm from "./components/GoalDetailsForm/GoalDetailsForm";

type Props = {
  goal: SavingsGoal;
  changeAmount: (params: ChangeSavingGoalAmountParams) => Promise<void>;
  changeAmountLoading?: boolean;
  updateGoal: (payload: UpdateSavingGoalPayloadParams) => Promise<void>;
  updateGoalLoading?: boolean;
  removeGoal: (savingGoalId: string) => Promise<void>;
  removeGoalLoading?: boolean;
};

const GoalDetails: FC<Props> = ({
  goal,
  changeAmount,
  changeAmountLoading = false,
  updateGoal,
  updateGoalLoading = false,
  removeGoal,
  removeGoalLoading = false,
}) => {
  return (
    <div className={s.container}>
      <GoalDetailsHeader
        goal={goal}
        updateGoal={updateGoal}
        updateGoalLoading={updateGoalLoading}
        removeGoal={removeGoal}
        removeGoalLoading={removeGoalLoading}
      />

      <GoalDetailsContent goal={goal} />

      <GoalDetailsForm
        changeAmount={changeAmount}
        changeAmountLoading={changeAmountLoading}
        goal={goal}
      />
    </div>
  );
};

export default GoalDetails;
