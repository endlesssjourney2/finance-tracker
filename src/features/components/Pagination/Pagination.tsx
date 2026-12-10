import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import type { FC } from "react";
import s from "./Pagination.module.css";

type Props = {
  page: number;
  totalPages: number;
  setPage: (page: number) => void;
};

const Pagination: FC<Props> = ({ page, totalPages, setPage }) => {
  if (totalPages <= 1) return null;

  return (
    <div className={s.pagination}>
      <button
        type="button"
        className={s.button}
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        <IconChevronLeft size={17} />
      </button>

      <span className={s.info}>
        <span className={s.currPage}>{page}</span> of {totalPages}
      </span>

      <button
        type="button"
        className={s.button}
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
      >
        <IconChevronRight size={17} />
      </button>
    </div>
  );
};

export default Pagination;
