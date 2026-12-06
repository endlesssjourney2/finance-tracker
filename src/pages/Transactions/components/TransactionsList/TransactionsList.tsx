import { useState, type FC } from "react";
import type {
  Transactions,
  UpdateTransactionParams,
} from "../../../../types/Transactions";
import ConfirmDialog from "../../../../features/components/ConfirmDialog/ConfirmDialog";
import s from "./TransactionsList.module.css";
import dayjs from "dayjs";
import EditTransactionModal from "../EditTransactionModal/EditTransactionModal";

type Props = {
  isTransactionsLoading: boolean;
  transactions: Transactions;
  removeTransaction: (transactionId: string) => Promise<void>;
  removeTransactionLoading: boolean;
  updateTransaction: (params: UpdateTransactionParams) => Promise<void>;
  updateTransactionLoading: boolean;
};

const TransactionsList: FC<Props> = ({
  isTransactionsLoading,
  transactions,
  removeTransaction,
  removeTransactionLoading,
  updateTransaction,
  updateTransactionLoading,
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
    <div className={s.container}>
      <h2 className={s.title}>Transactions</h2>
      <div className={s.tableWrapper}>
        {isTransactionsLoading ? (
          <div>Loading</div>
        ) : !transactions ? (
          <div className={s.status}>Transactions unavailable</div>
        ) : (
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col" className={`${s.th} ${s.titleCell}`}>
                  Title
                </th>
                <th scope="col" className={`${s.th} ${s.categoryCell}`}>
                  Category
                </th>
                <th scope="col" className={`${s.th} ${s.amountCell}`}>
                  Amount
                </th>
                <th scope="col" className={`${s.th} ${s.dateCell}`}>
                  Date
                </th>
                <th scope="col" className={`${s.th} ${s.actionsCell}`}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className={s.status}>
                    No transactions yet
                  </td>
                </tr>
              ) : (
                transactions.map((t) => (
                  <tr key={t.id} className={s.tableRow}>
                    <td className={`${s.td} ${s.titleCell}`}>{t.title}</td>
                    <td className={`${s.td} ${s.categoryCell} `}>{t.category}</td>
                    <td className={`${s.td} ${s.amountCell} ${s[t.type]}`}>{t.amount}</td>
                    <td className={`${s.td} ${s.dateCell}`}>
                      {dayjs(t.date).format("D MMMM YYYY")}
                    </td>
                    <td className={`${s.td} ${s.actionsCell}`}>
                      <ConfirmDialog
                        open={removeId === t.id}
                        onOpenChange={(open) => setRemoveId(open ? t.id : null)}
                        trigger={
                          <button type="button" className={s.removeBtn}>
                            Remove
                          </button>
                        }
                        title="Remove this transaction?"
                        description="This action cannot be undone"
                        confirmText="Remove"
                        onConfirm={() => handleRemove(t.id)}
                        loading={removeTransactionLoading}
                      />
                      <EditTransactionModal
                        transaction={t}
                        onConfirm={updateTransaction}
                        loading={updateTransactionLoading}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default TransactionsList;
