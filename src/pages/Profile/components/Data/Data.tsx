import { IconDownload, IconTrash } from "@tabler/icons-react";
import type { Transactions } from "../../../../types/Transactions";
import s from "./Data.module.css";
import { type FC } from "react";
import { downloadCsv } from "../../../../helpers/exportActions";
import RemoveAllTransactionsModal from "./components/RemoveAllTransactionsModal/RemoveAllTransactionsModal";

type Props = {
  transactions: Transactions;
  removeAllTransactions: () => Promise<void>;
  loading: boolean;
};

const Data: FC<Props> = ({ transactions, removeAllTransactions, loading }) => {
  return (
    <div className={s.container}>
      <h2 className={s.title}>Data management</h2>
      <div className={s.actions}>
        <div className={s.action}>
          <div className={s.left}>
            <IconDownload size={22} />
            <span>Export all transactions</span>
          </div>
          <button
            type="button"
            className={s.exportBtn}
            onClick={() => downloadCsv(transactions)}
            disabled={loading || transactions.length === 0}
          >
            Export CSV
          </button>
        </div>

        <div className={s.action}>
          <div className={s.left}>
            <IconTrash size={22} />
            <span>Remove all transactions</span>
          </div>
          <RemoveAllTransactionsModal
            onConfirm={removeAllTransactions}
            loading={loading}
            trigger={
              <button
                disabled={loading || transactions.length === 0}
                type="button"
                className={s.deleteBtn}
              >
                Remove transactions
              </button>
            }
          />
        </div>
      </div>
    </div>
  );
};

export default Data;
