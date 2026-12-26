import type { FC } from "react";
import type { Currency, CurrencyFilter } from "../../../types/Currency";
import s from "./CurrencySelect.module.css";

const CURRENCIES: { code: Currency; label: string }[] = [
  { code: "PLN", label: "Polish złoty" },
  { code: "EUR", label: "Euro" },
  { code: "USD", label: "US Dollar" },
];

type BaseProps = {
  disabled?: boolean;
  className?: string;
  id?: string;
};

type DefaultProps = BaseProps & {
  allowAll?: false;
  value: Currency;
  onChange: (currency: Currency) => void;
};

type FilterProps = BaseProps & {
  allowAll: true;
  value: CurrencyFilter;
  onChange: (currency: CurrencyFilter) => void;
};

type Props = DefaultProps | FilterProps;

const CurrencySelect: FC<Props> = ({
  value,
  onChange,
  disabled = false,
  className = "",
  id,
  allowAll,
}) => {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => {
        const value = e.target.value;

        if (allowAll && value === "all") {
          onChange("all");
          return;
        }
        const selected = CURRENCIES.find((v) => v.code === value);

        if (selected) onChange(selected.code);
      }}
      disabled={disabled}
      className={`${s.select} ${className}`}
    >
      {allowAll && <option value="all">All currencies</option>}

      {CURRENCIES.map(({ code, label }) => (
        <option key={code} value={code}>{`${code} - ${label}`}</option>
      ))}
    </select>
  );
};

export default CurrencySelect;
