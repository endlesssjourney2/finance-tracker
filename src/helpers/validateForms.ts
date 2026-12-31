export const validateTransactionForm = (
  title: string,
  amount: number,
  hasCategory: boolean,
) => {
  if (!title.trim()) {
    return "Enter a title";
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    return "Enter a valid amount";
  }

  if (!hasCategory) {
    return "Select a category";
  }

  return null;
};

export const validateGoalForm = (title: string, target: number) => {
  if (!title.trim()) {
    return "Enter a title";
  }

  if (!Number.isFinite(target) || target <= 0) {
    return "Enter a valid amount";
  }

  return null;
};
