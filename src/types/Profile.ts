import type { Currency } from "./Currency";

export type Profile = {
  id: string;
  display_name: string;
  avatar_path: string | null;
  default_currency: Currency;
};
