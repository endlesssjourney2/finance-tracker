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
import { downloadCsv, downloadJson } from "../../../../helpers/exportActions";
import { IconDownload } from "@tabler/icons-react";
import TransactionTableSkeleton from "./components/TransactionTableSkeleton/TransactionTableSkeleton";
import ErrorState from "../../../../features/components/ErrorState/ErrorState";
import CurrencySelect from "../../../../features/components/CurrencySelect/CurrencySelect";
import type { CurrencyFilter } from "../../../../types/Currency";
import CategoriesSelect from "../../../../features/components/CategoriesSelect/CategoriesSelect";
import useCategories from "../../../../hooks/useCategories";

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
  const { categories, isCategoriesLoading, refetchCategories } = useCategories(type);

  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(
    null,
  );

  const [sort, setSort] = useState<Sort>({
    field: null,
    direction: "asc",
  });

  const [currencyFilter, setCurrencyFilter] = useState<CurrencyFilter>("all");

  const [categoryFilter, setCategoryFilter] = useState("");

  const [search, setSearch] = useState("");

  const filteredTransactions = useMemo(() => {
    if (!transactions) return [];

    const normalizedSearch = search.trim().toLowerCase();

    const filtered = transactions.filter((t) => {
      const filterCurrency = currencyFilter === "all" || t.currency === currencyFilter;

      const filterSearch = t.title.toLowerCase().includes(normalizedSearch);

      const filterCategory = !categoryFilter || t.category_id === categoryFilter;

      return filterCurrency && filterSearch && filterCategory;
    });

    const { field, direction } = sort;

    if (!field) return filtered;

    return filtered.sort((a, b) => {
      const result =
        field === "amount" ? a.amount - b.amount : a[field].localeCompare(b[field]);

      return direction === "asc" ? result : -result;
    });
  }, [transactions, search, sort, currencyFilter, categoryFilter]);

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

  const showSkeleton = isTransactionsLoading && !isTransactionsRefetching;

  return (
    <>
      <div className={s.container}>
        <div className={s.header}>
          <h2 className={s.title}>Transactions</h2>
          <div className={s.right}>
            <CategoriesSelect
              categories={categories}
              value={categoryFilter}
              onChange={(c) => {
                setCategoryFilter(c);
                setPage(1);
              }}
              loading={isTransactionsLoading || isCategoriesLoading}
              onRetry={refetchCategories}
              className={s.select}
              placeholder="All"
              disabled={isTransactionsLoading || isCategoriesLoading}
              allowAll
            />
            <CurrencySelect
              value={currencyFilter}
              onChange={(e) => {
                setCurrencyFilter(e);
                setPage(1);
              }}
              allowAll
              className={s.select}
              disabled={isTransactionsLoading}
            />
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
        </div>

        <div className={s.actions}>
          <div className={s.exportActions}>
            <button
              className={s.exportBtn}
              type="button"
              onClick={() => downloadJson(filteredTransactions, type)}
              disabled={filteredTransactions.length === 0 || isTransactionsLoading}
            >
              <IconDownload size={15} />
              JSON
            </button>
            <button
              className={s.exportBtn}
              type="button"
              onClick={() => downloadCsv(filteredTransactions, type)}
              disabled={filteredTransactions.length === 0 || isTransactionsLoading}
            >
              <IconDownload size={15} />
              CSV
            </button>
          </div>

          {!isTransactionsLoading && transactions && (
            <Pagination page={page} setPage={setPage} totalPages={totalPages} />
          )}
        </div>

        <div className={s.tableWrapper}>
          {!showSkeleton && !transactions ? (
            <ErrorState
              title="Transactions unavailable"
              onRefetch={transactionsRefetch}
              isRefetching={isTransactionsRefetching}
            />
          ) : (
            <table className={s.table}>
              <TransactionTableHead sort={sort} handleSort={handleSort} />
              <tbody>
                {showSkeleton ? (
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
