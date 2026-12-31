import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  Transactions,
  TransactionsPayload,
  TransactionType,
  UpdateTransactionParams,
} from "../types/Transactions";
import { useAuth } from "../context/AuthContext";
import {
  addTransaction,
  deleteAllTransactions,
  deleteTransaction,
  getTransactions,
  importTransactions,
  updateTransactionById,
} from "../db/transactions";
import { toast } from "sonner";

const useTransactions = (type?: TransactionType) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    data: transactions,
    isLoading: isTransactionsLoading,
    refetch: refetchTransactions,
  } = useQuery<Transactions>({
    queryKey: ["transactions", user?.id, type ?? "all"],
    queryFn: () => {
      if (!user) throw new Error("User not authenticated");
      return getTransactions(user.id, type);
    },
    staleTime: 1000 * 5 * 60,
    enabled: !!user,
  });

  const addNewTransaction = useMutation({
    mutationFn: (payload: TransactionsPayload) => {
      if (!user) throw new Error("User not authenticated");
      return addTransaction(payload);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["transactions", user?.id],
      });
      toast.success("Transaction added");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const updateTransaction = useMutation({
    mutationFn: ({ transactionId, payload }: UpdateTransactionParams) => {
      if (!user) throw new Error("User not authenticated");
      return updateTransactionById(transactionId, payload);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["transactions", user?.id],
      });
      toast.success("Transaction updated");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const removeTransaction = useMutation({
    mutationFn: (transactionId: string) => {
      if (!user) throw new Error("User not authenticated");
      return deleteTransaction(transactionId);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["transactions", user?.id],
      });
      toast.success("Transaction removed");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const removeAllTransactions = useMutation({
    mutationFn: () => {
      if (!user) throw new Error("User not authenticated");
      return deleteAllTransactions(user.id);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["transactions", user?.id],
      });
      toast.success("All transactions removed");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const importTransactionsJSON = useMutation({
    mutationFn: (transactions: TransactionsPayload[]) => {
      if (!user) throw new Error("User not authenticated");
      return importTransactions(transactions);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["transactions", user?.id],
      });
      toast.success("Transactions imported successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return {
    transactions,
    refetchTransactions,
    isTransactionsLoading,
    addNewTransaction: addNewTransaction.mutateAsync,
    removeTransaction: removeTransaction.mutateAsync,
    updateTransaction: updateTransaction.mutateAsync,
    removeAllTransactions: removeAllTransactions.mutateAsync,
    importTransactionsJSON: importTransactionsJSON.mutateAsync,
    addNewTransactionLoading: addNewTransaction.isPending,
    removeTransactionLoading: removeTransaction.isPending,
    updateTransactionLoading: updateTransaction.isPending,
    removeAllTransactionsLoading: removeAllTransactions.isPending,
    importTransactionsJSONLoading: importTransactionsJSON.isPending,
  };
};

export default useTransactions;
