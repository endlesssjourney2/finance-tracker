import { useState, type FC, type SubmitEvent } from "react";
import type {
  TransactionsPayload,
  TransactionType,
} from "../../../../types/Transactions";
import s from "./TransactionForm.module.css";
import dayjs, { Dayjs } from "dayjs";
import DatePicker from "../../../../features/components/DatePicker/DatePicker";
import { toast } from "sonner";
import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";

type Props = {
  type: TransactionType;
  onAdd: (payload: TransactionsPayload) => Promise<void>;
  loading?: boolean;
  shortDate?: boolean;
};

const TransactionForm: FC<Props> = ({ type, onAdd, loading, shortDate = false }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState<Dayjs>(dayjs());

  const reset = () => {
    setTitle("");
    setAmount("");
    setDescription("");
    setCategory("");
    setDate(dayjs());
  };

  const validateForm = () => {
    if (!title.trim()) {
      toast.error("Enter a title");
      return false;
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      toast.error("Enter a valid amount");
      return false;
    }

    if (!category.trim()) {
      toast.error("Enter a category");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading || !validateForm()) return;

    try {
      await onAdd({
        type,
        title: title.trim(),
        amount: Number(amount),
        description: description.trim() || null,
        category: category.trim(),
        date: date.format("YYYY-MM-DD"),
      });

      reset();
    } catch {
      // handled in the mutation
    }
  };

  return (
    <form className={s.form} onSubmit={handleSubmit} noValidate aria-disabled={loading}>
      <h2 className={s.title}>Add {type}</h2>
      <div className={s.fields}>
        <label className={s.field}>
          Title
          <input
            className={s.input}
            placeholder="Transaction title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
          />
        </label>

        <label className={s.field}>
          Amount
          <input
            className={s.input}
            type="number"
            placeholder="Transaction amount"
            min={1}
            step={0.5}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={loading}
          />
        </label>

        <label className={s.field}>
          Category
          <input
            className={s.input}
            placeholder="Transaction category"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={loading}
          />
        </label>
        <label className={s.field}>
          Date
          <DatePicker
            date={date}
            onChange={setDate}
            disabled={loading}
            shortDate={shortDate}
          />
        </label>

        <label className={`${s.field} ${s.description}`}>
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
      </div>

      <div className={s.actions}>
        <button
          className={`${s.btn} ${s.reset}`}
          type="button"
          disabled={loading}
          onClick={reset}
        >
          Reset
        </button>
        <button className={`${s.btn} ${s.submit}`} type="submit" disabled={loading}>
          Add {type}
          {loading && (
            <Ring
              size="15"
              stroke="2"
              bgOpacity="0"
              speed="2"
              color="var(--color-bg-secondary)"
            />
          )}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
