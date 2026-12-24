import type { Currency } from "./Currency";

export type SavingsGoal = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  target_amount: number;
  current_amount: number;
  currency: Currency;
  created_at: string;
  updated_at: string;
};

export type SavingsGoals = SavingsGoal[];

export type SavingsGoalsPayload = Omit<
  SavingsGoal,
  "id" | "user_id" | "created_at" | "updated_at" | "currency"
> & {
  currency?: Currency;
};

export type UpdateSavingGoalPayload = Partial<SavingsGoalsPayload>;

export type UpdateSavingGoalPayloadParams = {
  savingGoalId: string;
  payload: UpdateSavingGoalPayload;
};

export type ChangeSavingGoalAmountParams = {
  savingGoalId: string;
  delta: number;
};
