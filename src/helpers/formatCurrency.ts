import type { Currency } from "../types/Currency";

const formatters: Partial<Record<Currency, Intl.NumberFormat>> = {};

export const formatCurrency = (amount: number, currency: Currency): string => {
  if (!formatters[currency]) {
    formatters[currency] = Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    });
  }

  return formatters[currency].format(amount);
};
