import { Dialog } from "radix-ui";
import s from "./AddGoalModal.module.css";
import { IconX } from "@tabler/icons-react";
import type { SavingsGoalsPayload } from "../../../../types/SavingsGoals";
import { useState, type FC } from "react";
import { toast } from "sonner";
import Loader from "../../../../features/components/Loader/Loader";
import type { Currency } from "../../../../types/Currency";
import CurrencySelect from "../../../../features/components/CurrencySelect/CurrencySelect";

type Props = {
  onAdd: (payload: SavingsGoalsPayload) => Promise<void>;
  loading?: boolean;
  defaultCurrency: Currency;
};

const AddGoalModal: FC<Props> = ({ onAdd, loading = false, defaultCurrency }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const [description, setDescription] = useState("");
  const [currency, setCurrency] = useState<Currency>(defaultCurrency);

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

  const reset = () => {
    setTitle("");
    setDescription("");
    setTarget("");
    setCurrency(defaultCurrency);
  };

  const handleAdd = async () => {
    if (loading || !validate()) return;

    try {
      await onAdd({
        title: title.trim(),
        description: description.trim() || null,
        target_amount: Number(target),
        current_amount: 0,
        currency,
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
        <button className={s.trigger}>Add goal</button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className={s.overlay} />

        <Dialog.Content className={s.content}>
          <div className={s.header}>
            <Dialog.Title className={s.title}>Add saving goal</Dialog.Title>
            <Dialog.Close asChild>
              <button className={s.closeIcon} disabled={loading}>
                <IconX size={20} />
              </button>
            </Dialog.Close>
          </div>
          <form
            className={s.form}
            onSubmit={(e) => {
              e.preventDefault();
              handleAdd();
            }}
            aria-disabled={loading}
          >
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
                className={s.select}
                disabled={loading}
              />
            </label>

            <div className={s.actions}>
              <Dialog.Close asChild>
                <button type="button" className={s.cancelBtn} disabled={loading}>
                  Cancel
                </button>
              </Dialog.Close>

              <button type="submit" className={s.submitBtn} disabled={loading}>
                Add
                {loading && <Loader />}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default AddGoalModal;
