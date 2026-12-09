import { useState, type FC } from "react";
import ConfirmDialog from "../../../../../../features/components/ConfirmDialog/ConfirmDialog";
import type {
  Transaction,
  UpdateTransactionParams,
} from "../../../../../../types/Transactions";
import s from "./TransactionTableRow.module.css";
import dayjs from "dayjs";
import EditTransactionModal from "../../../EditTransactionModal/EditTransactionModal";
import { IconTrash } from "@tabler/icons-react";

type Props = {
  transaction: Transaction;
  removeTransaction: (transactionId: string) => Promise<void>;
  removeTransactionLoading: boolean;
  updateTransaction: (params: UpdateTransactionParams) => Promise<void>;
  updateTransactionLoading: boolean;
  onSelect: () => void;
};

const TransactionTableRow: FC<Props> = ({
  transaction,
  removeTransaction,
  removeTransactionLoading,
  updateTransaction,
  updateTransactionLoading,
  onSelect,
}) => {
  const [removeId, setRemoveId] = useState<string | null>(null);

  const handleRemove = async (transactionId: string) => {
    if (removeTransactionLoading) return;

    try {
      await removeTransaction(transactionId);
      setRemoveId(null);
    } catch {
      // handled in the mutation
    }
  };

  return (
    <tr key={transaction.id} className={s.tableRow} onClick={onSelect}>
      <td className={`${s.td} ${s.titleCell}`}>{transaction.title}</td>
      <td className={`${s.td} ${s.categoryCell} `}>{transaction.category}</td>
      <td className={`${s.td} ${s.amountCell} ${s[transaction.type]}`}>
        {transaction.amount.toFixed(2)}
      </td>
      <td className={`${s.td} ${s.dateCell}`}>
        {dayjs(transaction.date).format("D MMMM YYYY")}
      </td>
      <td className={`${s.td} ${s.actionsCell}`} onClick={(e) => e.stopPropagation()}>
        <ConfirmDialog
          open={removeId === transaction.id}
          onOpenChange={(open) => setRemoveId(open ? transaction.id : null)}
          trigger={
            <button type="button" className={s.removeBtn}>
              <IconTrash size={15} />
            </button>
          }
          title="Remove this transaction?"
          description="This action cannot be undone"
          confirmText="Remove"
          onConfirm={() => handleRemove(transaction.id)}
          loading={removeTransactionLoading}
        />
        <EditTransactionModal
          transaction={transaction}
          onConfirm={updateTransaction}
          loading={updateTransactionLoading}
        />
      </td>
    </tr>
  );
};

export default TransactionTableRow;
