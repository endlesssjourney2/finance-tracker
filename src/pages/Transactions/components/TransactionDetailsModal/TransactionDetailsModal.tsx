import { type FC } from "react";
import type { Transaction } from "../../../../types/Transactions";
import { Dialog } from "radix-ui";
import s from "./TransactionDetailsModal.module.css";
import dayjs from "dayjs";
import { DialogClose } from "radix-ui/dialog";
import { formatCurrency } from "../../../../helpers/formatCurrency";
type Props = {
  transaction: Transaction;
  onClose: () => void;
};

const TransactionDetailsModal: FC<Props> = ({ transaction, onClose }) => {
  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className={s.overlay}>
          <Dialog.Content className={s.content}>
            <Dialog.Title className={s.title}>Transaction details</Dialog.Title>
            <Dialog.Description className={s.description}>
              Detailed information about your transaction
            </Dialog.Description>
            <div className={s.info}>
              <span className={s.type}>
                {transaction.type === "expense" ? "Expense" : "Income"}
              </span>

              <div className={`${s.amount} ${s[transaction.type]}`}>
                {transaction.type === "expense" ? "-" : "+"}
                {formatCurrency(transaction.amount, transaction.currency)}
              </div>

              <div className={s.transactionTitle}>{transaction.title}</div>
            </div>

            <div className={s.details}>
              <div className={s.row}>
                <span className={s.rowName}>Category</span>
                <span className={s.rowInfo}>{transaction.category}</span>
              </div>
              <div className={s.row}>
                <span className={s.rowName}>Date</span>
                <span className={s.rowInfo}>
                  {dayjs(transaction.date).format("D MMMM YYYY")}
                </span>
              </div>
              <div className={s.row}>
                <span className={s.rowName}>Created at</span>
                <span className={s.rowInfo}>
                  {dayjs(transaction.created_at).format("D MMMM YYYY, HH:mm")}
                </span>
              </div>
              <div className={s.row}>
                <span className={s.rowName}>Updated at</span>
                <span className={s.rowInfo}>
                  {dayjs(transaction.updated_at).format("D MMMM YYYY, HH:mm")}
                </span>
              </div>
            </div>
            <div className={s.descriptionBlock}>
              <span>Description</span>

              <p className={s.descriptionText}>
                {transaction.description?.trim() || "No description"}
              </p>
            </div>
            <DialogClose asChild>
              <button className={s.closeBtn}>Cancel</button>
            </DialogClose>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default TransactionDetailsModal;
