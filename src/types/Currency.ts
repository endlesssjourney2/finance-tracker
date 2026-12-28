export type Currency = "USD" | "PLN" | "EUR";

export type TotalSavedType = Partial<Record<Currency, number>>;

export type CurrencyFilter = Currency | "all";
