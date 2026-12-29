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
import { IconEdit } from "@tabler/icons-react";
import Loader from "../../../../features/components/Loader/Loader";
import type { Currency } from "../../../../types/Currency";
import CurrencySelect from "../../../../features/components/CurrencySelect/CurrencySelect";
import useCategories from "../../../../hooks/useCategories";
import CategoriesSelect from "../../../../features/components/CategoriesSelect/CategoriesSelect";

type Props = {
  transaction: Transaction;
  onConfirm: (params: UpdateTransactionParams) => Promise<void>;
  loading: boolean;
};

const EditTransactionModal: FC<Props> = ({ transaction, onConfirm, loading }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(transaction.title);
  const [amount, setAmount] = useState(String(transaction.amount));
  const [categoryId, setCategoryId] = useState(transaction.category_id);
  const [description, setDescription] = useState(transaction.description ?? "");
  const [date, setDate] = useState<Dayjs>(dayjs(transaction.date));
  const [type, setType] = useState<TransactionType>(transaction.type);
  const [currency, setCurrency] = useState<Currency>(transaction.currency);

  const { categories, isCategoriesLoading, refetchCategories } = useCategories(
    type,
    open,
  );

  const category = categories?.find((c) => c.id === categoryId);

  const reset = () => {
    setTitle(transaction.title);
    setAmount(String(transaction.amount));
    setDescription(transaction.description ?? "");
    setCategoryId(transaction.category_id);
    setDate(dayjs(transaction.date));
    setType(transaction.type);
    setCurrency(transaction.currency);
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

    if (!category) {
      toast.error("Select a category");
      return false;
    }

    return true;
  };

  const nothingChanged =
    title.trim() === transaction.title &&
    numericAmount === transaction.amount &&
    categoryId === transaction.category_id &&
    date.isSame(dayjs(transaction.date), "day") &&
    (description.trim() || null) === transaction.description &&
    type === transaction.type &&
    currency === transaction.currency;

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
          type,
          title: title.trim(),
          amount: numericAmount,
          category_id: categoryId,
          description: description.trim() || null,
          date: date.format("YYYY-MM-DD"),
          currency,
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
                      min={0.01}
                      step={0.01}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </label>
                  <label className={s.field}>
                    Type
                    <select
                      className={s.select}
                      disabled={loading}
                      value={type}
                      onChange={(e) => {
                        setType(e.target.value as TransactionType);
                        setCategoryId(null);
                      }}
                    >
                      <option value="expense">Expense</option>
                      <option value="income">Income</option>
                    </select>
                  </label>
                </div>
                <div className={s.row}>
                  <label className={s.field}>
                    Category
                    <CategoriesSelect
                      categories={categories}
                      value={category?.id ?? ""}
                      onChange={setCategoryId}
                      className={s.input}
                      disabled={loading || isCategoriesLoading}
                      placeholder="Transaction category"
                      onRetry={refetchCategories}
                      loading={loading || isCategoriesLoading}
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

                <label className={s.field}>
                  Currency
                  <CurrencySelect
                    className={s.currSelect}
                    value={currency}
                    onChange={setCurrency}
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
                    Edit
                    {loading && <Loader />}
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
