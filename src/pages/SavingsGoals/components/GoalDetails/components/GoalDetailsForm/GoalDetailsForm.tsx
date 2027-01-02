import { useState, type FC } from "react";
import s from "./GoalDetailsForm.module.css";
import { IconMinus, IconPlus } from "@tabler/icons-react";
import type {
  ChangeSavingGoalAmountParams,
  SavingsGoal,
} from "../../../../../../types/SavingsGoals";
import { toast } from "sonner";
import Loader from "../../../../../../features/components/Loader/Loader";
import { isValidAmount } from "../../../../../../helpers/money";

type Props = {
  goal: SavingsGoal;
  changeAmount: (params: ChangeSavingGoalAmountParams) => Promise<void>;
  changeAmountLoading?: boolean;
};

const GoalDetailsForm: FC<Props> = ({
  changeAmount,
  changeAmountLoading = false,
  goal,
}) => {
  const [action, setAction] = useState<"add" | "withdraw">("add");
  const [amount, setAmount] = useState("");

  const numericAmount = Number(amount);

  const validate = () => {
    if (!isValidAmount(numericAmount)) {
      toast.error("Enter a positive amount with up to two decimal places");
      return false;
    }

    if (action === "withdraw" && numericAmount > goal.current_amount) {
      toast.error("Insufficient funds");
      return false;
    }

    return true;
  };

  const handleChangeAmount = async () => {
    if (changeAmountLoading || !validate()) return;

    const delta = action === "add" ? numericAmount : -numericAmount;

    try {
      await changeAmount({ savingGoalId: goal.id, delta });

      if (action === "withdraw" && numericAmount === goal.current_amount)
        setAction("add");

      setAmount("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <div className={s.actions}>
        <button
          type="button"
          className={`${s.actionBtn} ${s.addBtn} ${action === "add" ? s.active : ""}`}
          onClick={() => setAction("add")}
          disabled={changeAmountLoading}
        >
          <IconPlus size={18} />
          Add
        </button>
        <button
          type="button"
          className={`${s.actionBtn} ${s.withdrawBtn} ${
            action === "withdraw" ? s.active : ""
          }`}
          onClick={() => setAction("withdraw")}
          disabled={changeAmountLoading || goal.current_amount === 0}
        >
          <IconMinus size={18} />
          Withdraw
        </button>
      </div>

      <form
        className={s.form}
        onSubmit={(e) => {
          e.preventDefault();
          handleChangeAmount();
        }}
      >
        <label className={s.field}>
          {action === "add" ? "Amount to add" : "Amount to withdraw"}

          <div className={s.inputContainer}>
            <input
              className={s.input}
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0.01"
              disabled={changeAmountLoading}
            />

            <button
              type="submit"
              className={`${s.submitBtn} ${action === "withdraw" ? s.withdrawSubmit : ""}`}
              disabled={changeAmountLoading}
            >
              {action === "add" ? "Add" : "Withdraw"}
              {changeAmountLoading && <Loader />}
            </button>
          </div>
        </label>
      </form>
    </>
  );
};

export default GoalDetailsForm;
