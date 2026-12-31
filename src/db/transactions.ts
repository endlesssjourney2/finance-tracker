import { supabase } from "../supabase";
import type {
  Transactions,
  TransactionsPayload,
  TransactionType,
  UpdateTransactionPayload,
} from "../types/Transactions";

export const getTransactions = async (
  userId: string,
  type?: TransactionType,
): Promise<Transactions> => {
  const query = supabase
    .from("transactions")
    .select("*, categories(name)")
    .eq("user_id", userId);

  if (type) {
    query.eq("type", type);
  }

  const { data, error } = await query.order("date", {
    ascending: false,
  });

  if (error) throw error;

  return data.map(({ categories, ...transactions }) => ({
    ...transactions,
    category: categories?.name ?? "Unknown category",
  }));
};

export const addTransaction = async (payload: TransactionsPayload) => {
  const { data, error } = await supabase
    .from("transactions")
    .insert(payload)
    .select()
    .single();

  if (error) throw error;

  return data;
};

export const deleteTransaction = async (transactionId: string) => {
  const { error } = await supabase.from("transactions").delete().eq("id", transactionId);

  if (error) throw error;
};

export const updateTransactionById = async (
  transactionId: string,
  payload: UpdateTransactionPayload,
) => {
  const { error } = await supabase
    .from("transactions")
    .update(payload)
    .eq("id", transactionId);

  if (error) throw error;
};

export const deleteAllTransactions = async (userId: string) => {
  const { error } = await supabase.from("transactions").delete().eq("user_id", userId);

  if (error) throw error;
};

export const importTransactions = async (transactions: TransactionsPayload[]) => {
  const { error } = await supabase.from("transactions").insert(transactions);

  if (error) throw error;
};
