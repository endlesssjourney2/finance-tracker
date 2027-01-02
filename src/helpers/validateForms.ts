import { isValidAmount } from "./money";

export const validateTransactionForm = (
  title: string,
  amount: number,
  hasCategory: boolean,
) => {
  if (!title.trim()) {
    return "Enter a title";
  }

  if (!isValidAmount(amount)) {
    return "Enter a positive amount with up to two decimal places";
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

  if (!isValidAmount(target)) {
    return "Enter a positive amount with up to two decimal places";
  }

  return null;
};
