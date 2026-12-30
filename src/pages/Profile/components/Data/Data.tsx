import { IconDatabaseImport, IconDownload, IconTrash } from "@tabler/icons-react";
import type { Transactions, TransactionsPayload } from "../../../../types/Transactions";
import s from "./Data.module.css";
import { useRef, type ChangeEvent, type FC } from "react";
import { downloadCsv, downloadJson } from "../../../../helpers/exportActions";
import RemoveAllTransactionsModal from "./components/RemoveAllTransactionsModal/RemoveAllTransactionsModal";

import useCategories from "../../../../hooks/useCategories";
import { toast } from "sonner";
import Loader from "../../../../features/components/Loader/Loader";
import {
  prepareTransactionsForImport,
  readJsonFile,
} from "../../../../helpers/importActions";

type Props = {
  transactions: Transactions;
  removeAllTransactions: () => Promise<void>;
  loading: boolean;
  importTransactionsJSON: (transactions: TransactionsPayload[]) => Promise<void>;
  importTransactionsJSONLoading: boolean;
};

const Data: FC<Props> = ({
  transactions,
  removeAllTransactions,
  loading,
  importTransactionsJSON,
  importTransactionsJSONLoading,
}) => {
  const { categories, isCategoriesLoading } = useCategories();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file || !categories || loading || importTransactionsJSONLoading) return;

    e.target.value = "";

    let readyToImport: TransactionsPayload[];

    try {
      const data = await readJsonFile(file);
      readyToImport = prepareTransactionsForImport(data.transactions, categories);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Invalid JSON file");
      return;
    }

    try {
      await importTransactionsJSON(readyToImport);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={s.container}>
      <h2 className={s.title}>Data management</h2>
      <div className={s.actions}>
        <div className={s.action}>
          <div className={s.left}>
            <IconDownload size={22} />
            <span>Export all transactions</span>
          </div>
          <div className={s.exportActions}>
            <button
              className={s.actionBtn}
              type="button"
              onClick={() => downloadJson(transactions)}
              disabled={transactions.length === 0}
            >
              JSON
            </button>
            <button
              className={s.actionBtn}
              type="button"
              onClick={() => downloadCsv(transactions)}
              disabled={transactions.length === 0}
            >
              CSV
            </button>
          </div>
        </div>

        <div className={s.action}>
          <div className={s.left}>
            <IconDatabaseImport size={22} />
            <span>Import transactions</span>
          </div>
          <button
            className={s.actionBtn}
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={
              loading ||
              importTransactionsJSONLoading ||
              isCategoriesLoading ||
              !categories
            }
          >
            {importTransactionsJSONLoading && <Loader size={16} />}JSON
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
                disabled={
                  importTransactionsJSONLoading || loading || transactions.length === 0
                }
                type="button"
                className={s.deleteBtn}
              >
                Remove transactions
              </button>
            }
          />
        </div>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileChange}
        hidden
      />
    </div>
  );
};

export default Data;
