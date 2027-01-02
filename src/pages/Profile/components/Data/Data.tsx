import { IconDatabaseImport, IconDownload, IconTrash } from "@tabler/icons-react";
import type { Transactions, TransactionPayload } from "../../../../types/Transactions";
import s from "./Data.module.css";
import { useRef, useState, type ChangeEvent, type FC } from "react";
import { downloadCsv, downloadJson } from "../../../../helpers/exportActions";
import RemoveAllTransactionsModal from "./components/RemoveAllTransactionsModal/RemoveAllTransactionsModal";

import useCategories from "../../../../hooks/useCategories";
import useRetry from "../../../../hooks/useRetry";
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
  importTransactionsJSON: (transactions: TransactionPayload[]) => Promise<void>;
  importTransactionsJSONLoading: boolean;
};

const Data: FC<Props> = ({
  transactions,
  removeAllTransactions,
  loading,
  importTransactionsJSON,
  importTransactionsJSONLoading,
}) => {
  const { categories, isCategoriesLoading, refetchCategories } = useCategories();
  const { isRetry, handleRefetch } = useRetry(refetchCategories);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);

  const isImporting = isProcessingFile || importTransactionsJSONLoading;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    input.value = "";

    if (!file || !categories || loading || isImporting) return;

    setIsProcessingFile(true);

    try {
      const data = await readJsonFile(file);

      if (fileInputRef.current !== input) return;

      const readyToImport = prepareTransactionsForImport(data.transactions, categories);

      await importTransactionsJSON(readyToImport).catch(console.error);
    } catch (error) {
      if (fileInputRef.current !== input) return;
      toast.error(error instanceof Error ? error.message : "Invalid JSON file");
    } finally {
      setIsProcessingFile(false);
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
          {!categories && (!isCategoriesLoading || isRetry) ? (
            <button
              className={s.actionBtn}
              type="button"
              onClick={handleRefetch}
              disabled={isRetry}
            >
              {isRetry && <Loader size={16} />}Retry loading categories
            </button>
          ) : (
            <button
              className={s.actionBtn}
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={loading || isImporting || !categories}
            >
              {isImporting && <Loader size={16} />}JSON
            </button>
          )}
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
                disabled={isImporting || loading || transactions.length === 0}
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
        disabled={loading || isImporting || !categories}
        hidden
      />
    </div>
  );
};

export default Data;
