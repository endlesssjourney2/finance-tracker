import type { FC } from "react";
import dayjs from "dayjs";
import s from "../Comparison.module.css";
import type { Currency } from "../../../../../../../types/Currency";
import { formatCurrency } from "../../../../../../../helpers/formatCurrency";

type Props = {
  month: string;
  amount: number;
  width: number;
  color: string;
  isBalance?: boolean;
  currency: Currency;
};

const ComparisonBarRow: FC<Props> = ({
  month,
  amount,
  width,
  color,
  isBalance = false,
  currency,
}) => {
  return (
    <div className={s.barRow}>
      <span className={s.month}>{dayjs(month).format("MMM YY")}</span>
      <div className={`${s.barContainer}  ${isBalance ? s.balanceBarContainer : ""}`}>
        <div
          className={`${s.bar} ${color} ${isBalance ? s.balanceBar : ""}`}
          style={{
            width: `${width}%`,
            left: isBalance && amount >= 0 ? "50%" : undefined,
            right: isBalance && amount < 0 ? "50%" : undefined,
          }}
        />
      </div>
      <span className={s.amount}>{formatCurrency(amount, currency)}</span>
    </div>
  );
};

export default ComparisonBarRow;
