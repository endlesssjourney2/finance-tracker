export type Currency = "USD" | "PLN" | "EUR";

export type TotalSavedByCurrency = Partial<Record<Currency, number>>;

export type CurrencyFilter = Currency | "all";
