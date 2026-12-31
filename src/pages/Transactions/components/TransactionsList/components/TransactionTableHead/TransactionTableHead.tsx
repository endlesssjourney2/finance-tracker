import type { FC } from "react";
import type { Sort, SortField } from "../../../../../../types/Sort";
import s from "./TransactionTableHead.module.css";
import { IconArrowDown, IconArrowsSort, IconArrowUp } from "@tabler/icons-react";

type Props = {
  sort: Sort;
  onSort: (field: SortField) => void;
};

const TransactionTableHead: FC<Props> = ({ sort, onSort }) => {
  const renderSortIcon = (field: SortField) => {
    if (sort.field !== field) {
      return <IconArrowsSort size={14} />;
    }

    return sort.direction === "asc" ? (
      <IconArrowUp size={14} />
    ) : (
      <IconArrowDown size={14} />
    );
  };

  return (
    <thead>
      <tr>
        <th scope="col" className={`${s.th} ${s.titleCell}`}>
          <button
            className={`${s.sortBtn} ${sort.field === "title" ? s.active : ""}`}
            type="button"
            onClick={() => onSort("title")}
          >
            Title
            {renderSortIcon("title")}
          </button>
        </th>
        <th scope="col" className={`${s.th} ${s.categoryCell}`}>
          Category
        </th>
        <th scope="col" className={`${s.th} ${s.amountCell}`}>
          <button
            className={`${s.sortBtn} ${sort.field === "amount" ? s.active : ""}`}
            type="button"
            onClick={() => onSort("amount")}
          >
            Amount
            {renderSortIcon("amount")}
          </button>
        </th>
        <th scope="col" className={`${s.th} ${s.dateCell}`}>
          <button
            className={`${s.sortBtn} ${sort.field === "date" ? s.active : ""}`}
            type="button"
            onClick={() => onSort("date")}
          >
            Date
            {renderSortIcon("date")}
          </button>
        </th>
        <th scope="col" className={`${s.th} ${s.actionsCell}`}>
          Actions
        </th>
      </tr>
    </thead>
  );
};

export default TransactionTableHead;
