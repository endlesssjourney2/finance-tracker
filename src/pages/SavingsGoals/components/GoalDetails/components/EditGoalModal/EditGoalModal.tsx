import { Dialog } from "radix-ui";
import { useState, type FC, type SubmitEvent } from "react";
import s from "./EditGoalModal.module.css";
import { IconEdit, IconX } from "@tabler/icons-react";
import { toast } from "sonner";
import type {
  SavingsGoal,
  UpdateSavingGoalPayloadParams,
} from "../../../../../../types/SavingsGoals";
import Loader from "../../../../../../features/components/Loader/Loader";
import type { Currency } from "../../../../../../types/Currency";
import CurrencySelect from "../../../../../../features/components/CurrencySelect/CurrencySelect";

type Props = {
  goal: SavingsGoal;
  onConfirm: (payload: UpdateSavingGoalPayloadParams) => Promise<void>;
  loading?: boolean;
};

const EditGoalModal: FC<Props> = ({ goal, onConfirm, loading = false }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(goal.title);
  const [target, setTarget] = useState(String(goal.target_amount));
  const [description, setDescription] = useState(goal.description ?? "");
  const [currency, setCurrency] = useState<Currency>(goal.currency);

  const reset = () => {
    setTitle(goal.title);
    setTarget(String(goal.target_amount));
    setDescription(goal.description ?? "");
    setCurrency(goal.currency);
  };

  const validate = () => {
    if (!title.trim()) {
      toast.error("Enter a title");
      return false;
    }

    if (!Number.isFinite(Number(target)) || Number(target) <= 0) {
      toast.error("Enter a valid amount");
      return false;
    }

    return true;
  };

  const nothingChanged =
    title.trim() === goal.title &&
    Number(target) === goal.target_amount &&
    (description.trim() || null) === goal.description &&
    currency === goal.currency;

  const handleSubmitUpdate = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading || !validate()) return;

    if (nothingChanged) {
      toast.info("Nothing changed");
      setOpen(false);
      return;
    }

    try {
      await onConfirm({
        savingGoalId: goal.id,
        payload: {
          title: title.trim(),
          target_amount: Number(target),
          currency,
          description: description.trim() || null,
        },
      });

      setOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(open) => {
        if (loading) return;

        if (open) reset();

        setOpen(open);
      }}
    >
      <Dialog.Trigger asChild disabled={loading}>
        <button className={s.trigger}>
          <IconEdit size={15} />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className={s.overlay} />

        <Dialog.Content className={s.content}>
          <div className={s.header}>
            <Dialog.Title className={s.title}> Edit saving goal</Dialog.Title>
            <Dialog.Close asChild>
              <button className={s.closeIcon} disabled={loading}>
                <IconX size={20} />
              </button>
            </Dialog.Close>
          </div>
          <form className={s.form} onSubmit={handleSubmitUpdate} aria-disabled={loading}>
            <label className={s.field}>
              Title
              <input
                className={s.input}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                placeholder="Goal title (e.g. new laptop)"
                disabled={loading}
              />
            </label>

            <label className={s.field}>
              Description (optional)
              <textarea
                className={s.textarea}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Type something about your goal"
                rows={2}
                disabled={loading}
              />
            </label>

            <label className={s.field}>
              Target amount
              <input
                className={s.input}
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                type="number"
                placeholder="0.00"
                step="0.01"
                min="0.01"
                disabled={loading}
              />
            </label>

            <label className={s.field}>
              Currency
              <CurrencySelect
                value={currency}
                onChange={setCurrency}
                disabled={loading || goal.current_amount > 0}
                className={s.select}
              />
              {goal.current_amount > 0 && (
                <span className={s.info}>
                  Currency cannot be changed while the goal has saved amount.
                </span>
              )}
            </label>

            <div className={s.actions}>
              <Dialog.Close asChild>
                <button type="button" className={s.cancelBtn} disabled={loading}>
                  Cancel
                </button>
              </Dialog.Close>

              <button type="submit" className={s.submitBtn} disabled={loading}>
                Edit
                {loading && <Loader />}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default EditGoalModal;
