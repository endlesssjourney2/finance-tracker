import { useState, type FC } from "react";
import type { TransactionsPayload, TransactionType } from "../../../types/Transactions";
import { Dialog } from "radix-ui";
import s from "./AddTransactionModal.module.css";
import { IconArrowDownLeft, IconArrowUpRight, IconX } from "@tabler/icons-react";
import TransactionForm from "../../../pages/Transactions/components/TransactionForm/TransactionForm";
import type { Currency } from "../../../types/Currency";

type Props = {
  onAdd: (payload: TransactionsPayload) => Promise<void>;
  loading?: boolean;
  defaultCurrency: Currency;
};

const AddTransactionModal: FC<Props> = ({ onAdd, loading, defaultCurrency }) => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<TransactionType>("expense");

  const handleOpenChange = (open: boolean) => {
    if (loading) return;

    if (open) {
      setType("expense");
    }

    setOpen(open);
  };

  const handleOnAdd = async (payload: TransactionsPayload) => {
    await onAdd(payload);
    setOpen(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>
        <button type="button" className={s.trigger} disabled={loading}>
          Add transaction
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={s.overlay}>
          <Dialog.Content className={s.content}>
            <div className={s.header}>
              <Dialog.Title className={s.title}>Add transaction</Dialog.Title>
              <Dialog.Close className={s.closeIcon} disabled={loading}>
                <IconX />
              </Dialog.Close>
            </div>

            <div className={s.typeSelect}>
              <button
                type="button"
                className={`${s.typeBtn} ${type === "income" ? s.income : ""}`}
                onClick={() => setType("income")}
                disabled={loading}
              >
                <IconArrowDownLeft size={20} />
                Income
              </button>

              <button
                type="button"
                className={`${s.typeBtn} ${type === "expense" ? s.expense : ""}`}
                onClick={() => setType("expense")}
                disabled={loading}
              >
                <IconArrowUpRight size={20} />
                Expense
              </button>
            </div>
            <TransactionForm
              defaultCurrency={defaultCurrency}
              shortDate
              type={type}
              onAdd={handleOnAdd}
              loading={loading}
            />
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default AddTransactionModal;
