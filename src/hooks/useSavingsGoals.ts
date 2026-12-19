import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../context/AuthContext";
import type {
  ChangeSavingGoalAmountParams,
  SavingsGoals,
  SavingsGoalsPayload,
  UpdateSavingGoalPayloadParams,
} from "../types/SavingsGoals";
import {
  addSavingGoal,
  changeGoalAmount,
  deleteSavingGoal,
  getSavingsGoals,
  updateSavingGoal,
} from "../db/savingsGoals";
import { toast } from "sonner";

const useSavingsGoals = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    data: savingsGoals,
    isLoading: isGoalsLoading,
    refetch: refetchGoals,
    isRefetching: isGoalsRefetching,
  } = useQuery<SavingsGoals>({
    queryKey: ["saving_goals", user?.id],
    queryFn: () => {
      if (!user) throw new Error("User not authenticated");
      return getSavingsGoals(user.id);
    },
    staleTime: 1000 * 5 * 60,
    enabled: !!user,
  });

  const addNewSavingGoal = useMutation({
    mutationFn: (payload: SavingsGoalsPayload) => {
      if (!user) throw new Error("User not authenticated");
      return addSavingGoal(payload);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["saving_goals", user?.id],
      });
      toast.success("Saving goal added");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const updateSavingGoalById = useMutation({
    mutationFn: ({ savingGoalId, payload }: UpdateSavingGoalPayloadParams) => {
      if (!user) throw new Error("User not authenticated");
      return updateSavingGoal(savingGoalId, payload);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["saving_goals", user?.id],
      });
      toast.success("Saving goal updated successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const changeSavingGoalAmount = useMutation({
    mutationFn: ({ savingGoalId, delta }: ChangeSavingGoalAmountParams) => {
      if (!user) throw new Error("User not authenticated");
      return changeGoalAmount(savingGoalId, delta);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["saving_goals", user?.id],
      });
      toast.success("Amount updated successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const removeSavingGoal = useMutation({
    mutationFn: (savingGoalId: string) => {
      if (!user) throw new Error("User not authenticated");
      return deleteSavingGoal(savingGoalId);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["saving_goals", user?.id],
      });
      toast.success("Saving deleted");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return {
    savingsGoals,
    refetchGoals,
    isGoalsRefetching,
    isGoalsLoading,
    addNewSavingGoal: addNewSavingGoal.mutateAsync,
    updateSavingGoal: updateSavingGoalById.mutateAsync,
    changeSavingGoalAmount: changeSavingGoalAmount.mutateAsync,
    removeSavingGoal: removeSavingGoal.mutateAsync,
    isAddNewSavingGoalLoading: addNewSavingGoal.isPending,
    isUpdateSavingGoalLoading: updateSavingGoalById.isPending,
    isChangeSavingGoalAmountLoading: changeSavingGoalAmount.isPending,
    isRemoveSavingGoalLoading: removeSavingGoal.isPending,
  };
};

export default useSavingsGoals;
