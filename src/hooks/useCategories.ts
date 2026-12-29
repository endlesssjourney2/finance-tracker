import { useAuth } from "../context/AuthContext";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { TransactionType } from "../types/Transactions";
import {
  addCategory,
  deleteCategory,
  getCategories,
  updateCategoryById,
} from "../db/categories";
import type { CategoryPayload, UpdateCategoryParams } from "../types/Categories";
import { toast } from "sonner";

const useCategories = (type?: TransactionType, enabled = true) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    data: categories,
    isLoading: isCategoriesLoading,
    refetch: refetchCategories,
  } = useQuery({
    queryKey: ["categories", user?.id, type ?? "all"],
    queryFn: () => getCategories(type),
    staleTime: 1000 * 5 * 60,
    enabled: !!user && enabled,
  });

  const addNewCategory = useMutation({
    mutationFn: (payload: CategoryPayload) => {
      if (!user) throw new Error("User not authenticated");
      return addCategory(payload);
    },

    onSuccess: async () => {
      if (!user) return;

      await queryClient.invalidateQueries({
        queryKey: ["categories", user.id],
      });
      toast.success("Category created successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const removeCategory = useMutation({
    mutationFn: (categoryId: string) => {
      if (!user) throw new Error("User not authenticated");
      return deleteCategory(categoryId);
    },

    onSuccess: async () => {
      if (!user) return;

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["categories", user.id],
        }),
        queryClient.invalidateQueries({
          queryKey: ["transactions", user.id],
        }),
      ]);
      toast.success("Category removed successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const updateCategory = useMutation({
    mutationFn: ({ categoryId, name }: UpdateCategoryParams) => {
      if (!user) throw new Error("User not authenticated");
      return updateCategoryById(categoryId, name);
    },

    onSuccess: async () => {
      if (!user) return;

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["categories", user.id],
        }),
        queryClient.invalidateQueries({
          queryKey: ["transactions", user.id],
        }),
      ]);
      toast.success("Category updated successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return {
    categories,
    isCategoriesLoading,
    refetchCategories,
    addNewCategory: addNewCategory.mutateAsync,
    removeCategory: removeCategory.mutateAsync,
    updateCategory: updateCategory.mutateAsync,
    isAddNewCategoryLoading: addNewCategory.isPending,
    isRemoveCategoryLoading: removeCategory.isPending,
    isUpdateCategoryLoading: updateCategory.isPending,
  };
};

export default useCategories;
