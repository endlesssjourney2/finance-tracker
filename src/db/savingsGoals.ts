import { supabase } from "../supabase";
import type {
  SavingsGoals,
  SavingsGoalsPayload,
  UpdateSavingGoalPayload,
} from "../types/SavingsGoals";

export const getSavingsGoals = async (userId: string): Promise<SavingsGoals> => {
  const { data, error } = await supabase
    .from("savings_goals")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
};

export const addSavingGoal = async (payload: SavingsGoalsPayload) => {
  const { data, error } = await supabase.from("savings_goals").insert(payload);

  if (error) throw error;

  return data;
};

export const updateSavingGoal = async (
  savingGoalId: string,
  payload: UpdateSavingGoalPayload,
) => {
  const { error } = await supabase
    .from("savings_goals")
    .update(payload)
    .eq("id", savingGoalId);

  if (error) throw error;
};

export const deleteSavingGoal = async (savingGoalId: string) => {
  const { error } = await supabase.from("savings_goals").delete().eq("id", savingGoalId);

  if (error) throw error;
};

export const changeGoalAmount = async (savingGoalId: string, delta: number) => {
  const { error } = await supabase.rpc("change_goal_amount", {
    p_goal_id: savingGoalId,
    p_delta: delta,
  });

  if (error) throw error;
};
