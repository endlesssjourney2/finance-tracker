import type { FC } from "react";
import s from "./TotalMonthly.module.css";
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import type { Currency } from "../../../../types/Currency";
import { formatCurrency } from "../../../../helpers/formatCurrency";
import { subtractAmounts } from "../../../../helpers/money";

type Props = {
  expense: number;
  income: number;
  month: string;
  currency: Currency;
};

const TotalMonthly: FC<Props> = ({ expense, income, month, currency }) => {
  const max = Math.max(expense, income);

  //avoid division by 0
  const incomeWidth = max ? (income / max) * 100 : 0;
  const expenseWidth = max ? (expense / max) * 100 : 0;

  const balance = subtractAmounts(income, expense);

  return (
    <div className={s.container}>
      <div className={s.header}>
        <h2 className={s.title}>Monthly total</h2>
        <div className={s.month}>{month}</div>
      </div>

      <div className={s.item}>
        <div className={s.itemHeader}>
          <span className={s.label}>
            <IconTrendingUp size={22} className={s.income} />
            Income
          </span>
          <span className={`${s.amount} ${s.income}`}>
            {formatCurrency(income, currency)}
          </span>
        </div>
        <div className={s.barContainer}>
          <div
            className={`${s.bar} ${s.incomeBar}`}
            style={{ width: `${incomeWidth}%` }}
          ></div>
        </div>
      </div>

      <div className={s.item}>
        <div className={s.itemHeader}>
          <span className={s.label}>
            <IconTrendingDown size={22} className={s.expense} />
            Expense
          </span>
          <span className={`${s.amount} ${s.expense}`}>
            {formatCurrency(expense, currency)}
          </span>
        </div>
        <div className={s.barContainer}>
          <div
            className={`${s.bar} ${s.expenseBar}`}
            style={{ width: `${expenseWidth}%` }}
          ></div>
        </div>
      </div>

      <div className={s.balance}>
        <span className={s.balanceTitle}>Monthly balance</span>

        <span
          className={`${s.balanceAmount} ${
            balance > 0 ? s.income : balance < 0 ? s.expense : ""
          }`}
        >
          {balance > 0 ? "+" : ""}
          {formatCurrency(balance, currency)}
        </span>
      </div>
    </div>
  );
};

export default TotalMonthly;
