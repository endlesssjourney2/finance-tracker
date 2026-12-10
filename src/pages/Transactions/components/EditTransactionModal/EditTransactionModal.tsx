import { useState, type FC, type SubmitEvent } from "react";
import type {
  Transaction,
  TransactionType,
  UpdateTransactionParams,
} from "../../../../types/Transactions";
import { Dialog } from "radix-ui";
import s from "./EditTransactionModal.module.css";
import { toast } from "sonner";
import DatePicker from "../../../../features/components/DatePicker/DatePicker";
import dayjs, { Dayjs } from "dayjs";
import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import { IconEdit } from "@tabler/icons-react";

type Props = {
  transaction: Transaction;
  onConfirm: (params: UpdateTransactionParams) => Promise<void>;
  loading: boolean;
};

const EditTransactionModal: FC<Props> = ({ transaction, onConfirm, loading }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(transaction.title);
  const [amount, setAmount] = useState(transaction.amount);
  const [category, setCategory] = useState(transaction.category);
  const [description, setDescription] = useState(transaction.description ?? "");
  const [date, setDate] = useState<Dayjs>(dayjs(transaction.date));
  const [type, setType] = useState<TransactionType>(transaction.type);

  const reset = () => {
    setTitle(transaction.title);
    setAmount(transaction.amount);
    setDescription(transaction.description ?? "");
    setCategory(transaction.category);
    setDate(dayjs(transaction.date));
    setType(transaction.type);
  };

  const validateForm = () => {
    if (!title.trim()) {
      toast.error("Enter a title");
      return false;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      toast.error("Enter a valid amount");
      return false;
    }

    if (!category.trim()) {
      toast.error("Enter a category");
      return false;
    }

    return true;
  };

  const nothingChanged =
    title.trim() === transaction.title &&
    amount === transaction.amount &&
    category.trim() === transaction.category &&
    date.isSame(dayjs(transaction.date), "day") &&
    (description.trim() || null) === transaction.description &&
    type === transaction.type;

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading || !validateForm()) return;

    if (nothingChanged) {
      toast.info("Nothing changed");
      setOpen(false);
      return;
    }

    try {
      await onConfirm({
        transactionId: transaction.id,
        payload: {
          type: type,
          title: title.trim(),
          amount: amount,
          category: category.trim(),
          description: description.trim() || null,
          date: date.format("YYYY-MM-DD"),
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
      onOpenChange={(value) => {
        if (loading) return;

        if (value) reset();

        setOpen(value);
      }}
    >
      <Dialog.Trigger asChild>
        <button type="button" className={s.trigger} disabled={loading}>
          <IconEdit size={15} />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={s.overlay}>
          <Dialog.Content className={s.content}>
            <Dialog.Title className={s.title}>Edit transaction</Dialog.Title>
            <Dialog.Description className={s.description}>
              Update your transaction details
            </Dialog.Description>
            <form onSubmit={handleSubmit} noValidate aria-disabled={loading}>
              <div className={s.fields}>
                <label className={s.field}>
                  Title
                  <input
                    className={s.input}
                    disabled={loading}
                    placeholder="Transaction title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </label>
                <div className={s.row}>
                  <label className={s.field}>
                    Amount
                    <input
                      className={s.input}
                      disabled={loading}
                      placeholder="Transaction amount"
                      type="number"
                      value={amount}
                      min={1}
                      step={0.5}
                      onChange={(e) => setAmount(Number(e.target.value))}
                    />
                  </label>
                  <label className={s.field}>
                    Type
                    <select
                      className={s.select}
                      disabled={loading}
                      value={type}
                      onChange={(e) => setType(e.target.value as TransactionType)}
                    >
                      <option value="expense">Expense</option>
                      <option value="income">Income</option>
                    </select>
                  </label>
                </div>
                <div className={s.row}>
                  <label className={s.field}>
                    Category
                    <input
                      className={s.input}
                      disabled={loading}
                      placeholder="Transaction category"
                      type="text"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    />
                  </label>
                  <label className={s.field}>
                    Date
                    <DatePicker date={date} onChange={setDate} disabled={loading} />
                  </label>
                </div>
                <label className={s.field}>
                  Description
                  <textarea
                    className={s.textarea}
                    placeholder="Transaction description(optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={loading}
                    rows={1}
                  />
                </label>

                <div className={s.actions}>
                  <Dialog.Close asChild>
                    <button type="button" className={s.cancelBtn} disabled={loading}>
                      Cancel
                    </button>
                  </Dialog.Close>

                  <button type="submit" className={s.submitBtn} disabled={loading}>
                    Edit
                    {loading && (
                      <Ring
                        size="13"
                        stroke="2"
                        bgOpacity="0"
                        speed="2"
                        color="var(--color-bg-secondary)"
                      />
                    )}
                  </button>
                </div>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default EditTransactionModal;
