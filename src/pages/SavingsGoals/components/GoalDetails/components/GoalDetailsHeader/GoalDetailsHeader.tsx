import { useState, type FC } from "react";
import ConfirmDialog from "../../../../../../features/components/ConfirmDialog/ConfirmDialog";
import EditGoalModal from "../EditGoalModal/EditGoalModal";
import s from "./GoalDetailsHeader.module.css";
import type {
  SavingsGoal,
  UpdateSavingGoalPayloadParams,
} from "../../../../../../types/SavingsGoals";
import { IconTrash } from "@tabler/icons-react";

type Props = {
  goal: SavingsGoal;
  updateGoal: (payload: UpdateSavingGoalPayloadParams) => Promise<void>;
  updateGoalLoading?: boolean;
  removeGoal: (savingGoalId: string) => Promise<void>;
  removeGoalLoading?: boolean;
};

const GoalDetailsHeader: FC<Props> = ({
  goal,
  updateGoal,
  updateGoalLoading = false,
  removeGoal,
  removeGoalLoading = false,
}) => {
  const [removeOpen, setRemoveOpen] = useState(false);

  const handleRemoveGoal = async () => {
    if (removeGoalLoading) return;

    try {
      await removeGoal(goal.id);
      setRemoveOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={s.header}>
      <div className={s.headerInfo}>
        <h2 className={s.title}>{goal.title}</h2>
        {goal.description && <p className={s.description}>{goal.description}</p>}
      </div>
      <div className={s.actions}>
        <EditGoalModal goal={goal} onConfirm={updateGoal} loading={updateGoalLoading} />
        <ConfirmDialog
          open={removeOpen}
          onOpenChange={setRemoveOpen}
          trigger={
            <button type="button" className={s.removeBtn} disabled={removeGoalLoading}>
              <IconTrash size={15} />
            </button>
          }
          title="Remove this goal?"
          description="This action cannot be undone"
          confirmText="Remove"
          onConfirm={handleRemoveGoal}
          loading={removeGoalLoading}
        />
      </div>
    </div>
  );
};

export default GoalDetailsHeader;
