import { useState } from "react";

const usePagination = <T>(items: T[], perPage = 10) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / perPage));

  const currentPage = page <= totalPages ? page : totalPages;

  if (page !== currentPage) {
    setPage(currentPage);
  }

  const startIndex = (currentPage - 1) * perPage;

  const paginatedItems = items.slice(startIndex, startIndex + perPage);

  return {
    page: currentPage,
    setPage,
    totalPages,
    paginatedItems,
  };
};

export default usePagination;
