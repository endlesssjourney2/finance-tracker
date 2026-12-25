import { useState, type FC, type SubmitEvent } from "react";
import type {
  TransactionsPayload,
  TransactionType,
} from "../../../../types/Transactions";
import s from "./TransactionForm.module.css";
import dayjs, { Dayjs } from "dayjs";
import DatePicker from "../../../../features/components/DatePicker/DatePicker";
import { toast } from "sonner";
import Loader from "../../../../features/components/Loader/Loader";
import type { Currency } from "../../../../types/Currency";
import CurrencySelect from "../../../../features/components/CurrencySelect/CurrencySelect";

type Props = {
  type: TransactionType;
  onAdd: (payload: TransactionsPayload) => Promise<void>;
  loading?: boolean;
  shortDate?: boolean;
  defaultCurrency: Currency;
};

const TransactionForm: FC<Props> = ({
  type,
  onAdd,
  loading,
  shortDate = false,
  defaultCurrency,
}) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [currency, setCurrency] = useState<Currency>(defaultCurrency);
  const [date, setDate] = useState<Dayjs>(dayjs());

  const reset = () => {
    setTitle("");
    setAmount("");
    setDescription("");
    setCategory("");
    setCurrency(defaultCurrency);
    setDate(dayjs());
  };

  const numericAmount = Number(amount);

  const validateForm = () => {
    if (!title.trim()) {
      toast.error("Enter a title");
      return false;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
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
        amount: numericAmount,
        description: description.trim() || null,
        category: category.trim(),
        currency,
        date: date.format("YYYY-MM-DD"),
      });

      reset();
    } catch (error) {
      console.error(error);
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
            min={0.01}
            step={0.01}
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

        <label className={`${s.field} ${s.currency}`}>
          Currency
          <CurrencySelect
            value={currency}
            onChange={setCurrency}
            className={s.select}
            disabled={loading}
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
          {loading && <Loader />}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
