import type { FC } from "react";
import type { Currency } from "../../../types/Currency";
import s from "./CurrencySelect.module.css";

const CURRENCIES: { code: Currency; label: string }[] = [
  { code: "PLN", label: "Polish złoty" },
  { code: "EUR", label: "Euro" },
  { code: "USD", label: "US Dollar" },
];

type Props = {
  value: Currency;
  onChange: (currency: Currency) => void;
  disabled?: boolean;
  className?: string;
  id?: string;
};

const CurrencySelect: FC<Props> = ({
  value,
  onChange,
  disabled = false,
  className = "",
  id,
}) => {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value as Currency)}
      disabled={disabled}
      className={`${s.select} ${className}`}
    >
      {CURRENCIES.map(({ code, label }) => (
        <option key={code} value={code}>{`${code} - ${label}`}</option>
      ))}
    </select>
  );
};

export default CurrencySelect;
