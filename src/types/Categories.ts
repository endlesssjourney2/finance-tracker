import type { TransactionType } from "./Transactions";

export type Category = {
  id: string;
  user_id: string | null;
  name: string;
  type: TransactionType;
  created_at: string;
};

export type Categories = Category[];

export type CategoryPayload = Pick<Category, "name" | "type">;

export type UpdateCategoryParams = {
  categoryId: string;
  name: string;
};
