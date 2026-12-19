import { useMemo, useState, type FC } from "react";
import type {
  Transaction,
  Transactions,
  TransactionType,
  UpdateTransactionParams,
} from "../../../../types/Transactions";
import s from "./TransactionsList.module.css";
import TransactionDetailsModal from "../TransactionDetailsModal/TransactionDetailsModal";
import TransactionTableRow from "./components/TransactionTableRow/TransactionTableRow";
import TransactionTableHead from "./components/TransactionTableHead/TransactionTableHead";
import type { Sort, SortField } from "../../../../types/Sort";
import Pagination from "../../../../features/components/Pagination/Pagination";
import usePagination from "../../../../hooks/usePagination";
import { downloadCsv } from "../../../../helpers/exportActions";
import { IconDownload } from "@tabler/icons-react";
import TransactionTableSkeleton from "./components/TransactionTableSkeleton/TransactionTableSkeleton";
import ErrorState from "../../../../features/components/ErrorState/ErrorState";

type Props = {
  type: TransactionType;
  isTransactionsLoading: boolean;
  transactions: Transactions | undefined;
  removeTransaction: (transactionId: string) => Promise<void>;
  removeTransactionLoading: boolean;
  updateTransaction: (params: UpdateTransactionParams) => Promise<void>;
  updateTransactionLoading: boolean;
  transactionsRefetch: () => void;
  isTransactionsRefetching?: boolean;
};

const TransactionsList: FC<Props> = ({
  type,
  isTransactionsLoading,
  transactions,
  removeTransaction,
  removeTransactionLoading,
  updateTransaction,
  updateTransactionLoading,
  transactionsRefetch,
  isTransactionsRefetching,
}) => {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(
    null,
  );

  const [sort, setSort] = useState<Sort>({
    field: null,
    direction: "asc",
  });

  const [search, setSearch] = useState("");

  const filteredTransactions = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const filteredSearch =
      transactions?.filter((t) => t.title.toLowerCase().includes(normalizedSearch)) ?? [];

    const { field, direction } = sort;

    if (!field) return filteredSearch;

    return filteredSearch.sort((a, b) => {
      const result =
        field === "amount" ? a.amount - b.amount : a[field].localeCompare(b[field]);

      return direction === "asc" ? result : -result;
    });
  }, [transactions, search, sort]);

  const { page, paginatedItems, setPage, totalPages } = usePagination(
    filteredTransactions,
    10,
  );

  const handleSort = (field: SortField) => {
    setSort((prev) => ({
      field,
      direction: prev.field === field && prev.direction === "asc" ? "desc" : "asc",
    }));
    setPage(1);
  };

  return (
    <>
      <div className={s.container}>
        <div className={s.header}>
          <h2 className={s.title}>Transactions</h2>
          <input
            placeholder="Search by transaction title"
            className={s.searchInput}
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className={s.actions}>
          <button
            className={s.exportCsv}
            type="button"
            onClick={() => downloadCsv(filteredTransactions, type)}
            disabled={filteredTransactions.length === 0 || isTransactionsLoading}
          >
            <IconDownload size={15} />
            Download
          </button>
          {!isTransactionsLoading && transactions && (
            <Pagination page={page} setPage={setPage} totalPages={totalPages} />
          )}
        </div>

        <div className={s.tableWrapper}>
          {!isTransactionsLoading && !transactions ? (
            <ErrorState
              title="Transactions unavailable"
              onRefetch={transactionsRefetch}
              isRefetching={isTransactionsRefetching}
            />
          ) : (
            <table className={s.table}>
              <TransactionTableHead sort={sort} handleSort={handleSort} />
              <tbody>
                {isTransactionsLoading && !isTransactionsRefetching ? (
                  <TransactionTableSkeleton />
                ) : paginatedItems.length === 0 ? (
                  <tr>
                    <td colSpan={5} className={s.status}>
                      {transactions?.length === 0
                        ? "No transactions yet"
                        : "No matching transactions"}
                    </td>
                  </tr>
                ) : (
                  paginatedItems.map((t) => (
                    <TransactionTableRow
                      key={t.id}
                      transaction={t}
                      removeTransaction={removeTransaction}
                      removeTransactionLoading={removeTransactionLoading}
                      updateTransaction={updateTransaction}
                      updateTransactionLoading={updateTransactionLoading}
                      onSelect={() => setSelectedTransaction(t)}
                    />
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
      {selectedTransaction && (
        <TransactionDetailsModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
    </>
  );
};

export default TransactionsList;
