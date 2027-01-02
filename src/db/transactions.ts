import { supabase } from "../supabase";
import type {
  Transactions,
  TransactionPayload,
  TransactionType,
  UpdateTransactionPayload,
} from "../types/Transactions";

const PAGE_SIZE = 1000;

export const getTransactions = async (
  userId: string,
  type?: TransactionType,
): Promise<Transactions> => {
  const getPage = async (from: number) => {
    const query = supabase
      .from("transactions")
      .select("*, categories(name)", { count: "exact" })
      .eq("user_id", userId);

    if (type) query.eq("type", type);

    const { data, error, count } = await query
      .order("date", { ascending: false })
      .order("id", { ascending: false })
      .range(from, from + PAGE_SIZE - 1);

    if (error) throw error;

    return { data, count };
  };

  const { data, count } = await getPage(0);

  if (count === null) {
    throw new Error("Could not get transactions count");
  }

  while (data.length < count) {
    const { data: nextPage, count: nextCount } = await getPage(data.length);

    if (nextCount !== count || nextPage.length === 0) {
      throw new Error("Could not load all transactions");
    }

    data.push(...nextPage);
  }

  const uniqueIds = new Set(data.map((t) => t.id));

  if (uniqueIds.size !== data.length) {
    throw new Error("Transactions changed during loading");
  }

  return data.map(({ categories, ...transaction }) => ({
    ...transaction,
    category: categories?.name ?? "Unknown category",
  }));
};

export const addTransaction = async (payload: TransactionPayload) => {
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

export const importTransactions = async (transactions: TransactionPayload[]) => {
  const { error } = await supabase.from("transactions").insert(transactions);

  if (error) throw error;
};
