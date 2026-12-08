export type SortField = "title" | "amount" | "date";
type SortDirection = "asc" | "desc";

export type Sort = {
  field: SortField | null;
  direction: SortDirection;
};
