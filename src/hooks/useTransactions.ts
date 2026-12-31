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

  const handleTransactionSuccess = async (message: string) => {
    if (!user) return;

    await queryClient.invalidateQueries({
      queryKey: ["transactions", user.id],
    });
    toast.success(message);
  };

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

    onSuccess: () => handleTransactionSuccess("Transaction added"),

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const updateTransaction = useMutation({
    mutationFn: ({ transactionId, payload }: UpdateTransactionParams) => {
      if (!user) throw new Error("User not authenticated");
      return updateTransactionById(transactionId, payload);
    },

    onSuccess: () => handleTransactionSuccess("Transaction updated"),

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const removeTransaction = useMutation({
    mutationFn: (transactionId: string) => {
      if (!user) throw new Error("User not authenticated");
      return deleteTransaction(transactionId);
    },

    onSuccess: () => handleTransactionSuccess("Transaction removed"),

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const removeAllTransactions = useMutation({
    mutationFn: () => {
      if (!user) throw new Error("User not authenticated");
      return deleteAllTransactions(user.id);
    },

    onSuccess: () => handleTransactionSuccess("All transactions removed"),

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const importTransactionsJSON = useMutation({
    mutationFn: (transactions: TransactionsPayload[]) => {
      if (!user) throw new Error("User not authenticated");
      return importTransactions(transactions);
    },

    onSuccess: () => handleTransactionSuccess("Transactions imported successfully"),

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
    isAddNewTransactionLoading: addNewTransaction.isPending,
    isRemoveTransactionLoading: removeTransaction.isPending,
    isUpdateTransactionLoading: updateTransaction.isPending,
    isRemoveAllTransactionsLoading: removeAllTransactions.isPending,
    isImportTransactionsJSONLoading: importTransactionsJSON.isPending,
  };
};

export default useTransactions;
