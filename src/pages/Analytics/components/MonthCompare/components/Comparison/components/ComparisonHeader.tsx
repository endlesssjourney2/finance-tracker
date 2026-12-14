import type { FC } from "react";
import { IconEqual, IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import s from "../Comparison.module.css";

type Props = {
  title: string;
  diff: number;
  isExpense?: boolean;
};

const ComparisonHeader: FC<Props> = ({ title, diff, isExpense = false }) => {
  const isPositive = isExpense ? diff < 0 : diff > 0;

  const color = diff === 0 ? s.neutral : isPositive ? s.positive : s.negative;

  return (
    <div className={s.comparisonHeader}>
      <h3 className={s.comparisonTitle}>{title}</h3>
      <div className={`${s.rateContainer} ${color}`}>
        <span>{diff > 0 ? `+${diff.toFixed(2)}` : diff.toFixed(2)}</span>
        {diff > 0 ? (
          <IconTrendingUp size={15} />
        ) : diff < 0 ? (
          <IconTrendingDown size={15} />
        ) : (
          <IconEqual size={15} />
        )}
      </div>
    </div>
  );
};

export default ComparisonHeader;
