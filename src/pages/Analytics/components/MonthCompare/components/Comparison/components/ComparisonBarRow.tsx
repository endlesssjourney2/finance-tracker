import type { FC } from "react";
import dayjs from "dayjs";
import s from "../Comparison.module.css";

type Props = {
  month: string;
  amount: number;
  width: number;
  color: string;
  isBalance?: boolean;
};

const ComparisonBarRow: FC<Props> = ({
  month,
  amount,
  width,
  color,
  isBalance = false,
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
      <span className={s.amount}>{amount.toFixed(2)}</span>
    </div>
  );
};

export default ComparisonBarRow;
