import type { FC } from "react";
import type { MonthlyTotal } from "../../../../../../types/Analytics";
import s from "./Comparison.module.css";
import dayjs from "dayjs";

type Props = {
  firstMonthTotal: MonthlyTotal;
  secondMonthTotal: MonthlyTotal;
};

const Comparison: FC<Props> = ({ firstMonthTotal, secondMonthTotal }) => {
  const firstMonth = firstMonthTotal.date;
  const secondMonth = secondMonthTotal.date;

  const firstIncome = firstMonthTotal.income;
  const secondIncome = secondMonthTotal.income;

  const maxIncome = Math.max(firstIncome, secondIncome);

  const firstIncomeWidth = maxIncome ? (firstIncome / maxIncome) * 100 : 0;
  const secondIncomeWidth = maxIncome ? (secondIncome / maxIncome) * 100 : 0;

  const firstExpense = firstMonthTotal.expense;
  const secondExpense = secondMonthTotal.expense;

  const maxExpense = Math.max(firstExpense, secondExpense);

  const firstExpenseWidth = maxExpense ? (firstExpense / maxExpense) * 100 : 0;
  const secondExpenseWidth = maxExpense ? (secondExpense / maxExpense) * 100 : 0;

  const firstBalance = firstIncome - firstExpense;
  const secondBalance = secondIncome - secondExpense;

  const maxBalance = Math.max(Math.abs(firstBalance), Math.abs(secondBalance));

  //50 instead of 100
  //half of the range is for positive values and the other half is for negative values.
  const firstBalanceWidth = maxBalance ? (Math.abs(firstBalance) / maxBalance) * 50 : 0;

  const secondBalanceWidth = maxBalance ? (Math.abs(secondBalance) / maxBalance) * 50 : 0;

  return (
    <div className={s.comparison}>
      <div className={s.comparisonContainer}>
        <h3 className={s.comparisonTitle}>Income</h3>

        <div className={s.barRow}>
          <span className={s.month}>{dayjs(firstMonth).format("MMM YY")}</span>
          <div className={s.barContainer}>
            <div
              className={`${s.bar} ${s.firstColor}`}
              style={{ width: `${firstIncomeWidth}%` }}
            />
          </div>
          <span className={s.amount}>{firstIncome.toFixed(2)}</span>
        </div>

        <div className={s.barRow}>
          <span className={s.month}>{dayjs(secondMonth).format("MMM YY")}</span>
          <div className={s.barContainer}>
            <div
              className={`${s.bar} ${s.secondColor}`}
              style={{ width: `${secondIncomeWidth}%` }}
            />
          </div>
          <span className={s.amount}>{secondIncome.toFixed(2)}</span>
        </div>
      </div>

      <div className={s.comparisonContainer}>
        <h3 className={s.comparisonTitle}>Expense</h3>

        <div className={s.barRow}>
          <span className={s.month}>{dayjs(firstMonth).format("MMM YY")}</span>
          <div className={s.barContainer}>
            <div
              className={`${s.bar} ${s.firstColor}`}
              style={{ width: `${firstExpenseWidth}%` }}
            />
          </div>
          <span className={s.amount}>{firstExpense.toFixed(2)}</span>
        </div>

        <div className={s.barRow}>
          <span className={s.month}>{dayjs(secondMonth).format("MMM YY")}</span>
          <div className={s.barContainer}>
            <div
              className={`${s.bar} ${s.secondColor}`}
              style={{ width: `${secondExpenseWidth}%` }}
            />
          </div>
          <span className={s.amount}>{secondExpense.toFixed(2)}</span>
        </div>
      </div>
      <div className={s.comparisonContainer}>
        <h3 className={s.comparisonTitle}>Balance</h3>

        <div className={s.barRow}>
          <span className={s.month}>{dayjs(firstMonth).format("MMM YY")}</span>
          <div className={`${s.barContainer} ${s.balanceBarContainer}`}>
            <div
              className={`${s.bar} ${s.firstColor} ${s.balanceBar}`}
              style={{
                width: `${firstBalanceWidth}%`,
                left: firstBalance >= 0 ? "50%" : undefined,
                right: firstBalance < 0 ? "50%" : undefined,
              }}
            />
          </div>
          <span className={s.amount}>{firstBalance.toFixed(2)}</span>
        </div>

        <div className={s.barRow}>
          <span className={s.month}>{dayjs(secondMonth).format("MMM YY")}</span>
          <div className={`${s.barContainer} ${s.balanceBarContainer}`}>
            <div
              className={`${s.bar} ${s.secondColor} ${s.balanceBar}`}
              style={{
                width: `${secondBalanceWidth}%`,
                left: secondBalance >= 0 ? "50%" : undefined,
                right: secondBalance < 0 ? "50%" : undefined,
              }}
            />
          </div>
          <span className={s.amount}>{secondBalance.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default Comparison;
