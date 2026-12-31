import { supabase } from "../supabase";
import type { Categories, CategoryPayload } from "../types/Categories";
import type { TransactionType } from "../types/Transactions";

export const getCategories = async (type?: TransactionType): Promise<Categories> => {
  const query = supabase.from("categories").select("*");

  if (type) {
    query.eq("type", type);
  }

  const { data, error } = await query.order("name", {
    ascending: true,
  });

  if (error) throw error;

  return data;
};

export const addCategory = async (payload: CategoryPayload) => {
  const { error } = await supabase.from("categories").insert(payload);

  if (error) throw error;
};

export const deleteCategory = async (categoryId: string) => {
  const { error } = await supabase.from("categories").delete().eq("id", categoryId);

  if (error) throw error;
};

export const updateCategoryById = async (categoryId: string, name: string) => {
  const { error } = await supabase
    .from("categories")
    .update({ name })
    .eq("id", categoryId);

  if (error) throw error;
};
