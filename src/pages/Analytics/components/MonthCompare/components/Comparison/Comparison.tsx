import type { FC } from "react";
import type { MonthlyTotal } from "../../../../../../types/Analytics";
import s from "./Comparison.module.css";
import ComparisonHeader from "./components/ComparisonHeader";
import ComparisonBarRow from "./components/ComparisonBarRow";
import type { Currency } from "../../../../../../types/Currency";
import { subtractAmounts } from "../../../../../../helpers/money";

type Props = {
  firstMonthTotal: MonthlyTotal;
  secondMonthTotal: MonthlyTotal;
  currency: Currency;
};

const Comparison: FC<Props> = ({ firstMonthTotal, secondMonthTotal, currency }) => {
  const firstMonth = firstMonthTotal.date;
  const secondMonth = secondMonthTotal.date;

  const firstIncome = firstMonthTotal.income;
  const secondIncome = secondMonthTotal.income;

  const incomeDiff = subtractAmounts(secondIncome, firstIncome);

  const maxIncome = Math.max(firstIncome, secondIncome);

  const firstIncomeWidth = maxIncome ? (firstIncome / maxIncome) * 100 : 0;
  const secondIncomeWidth = maxIncome ? (secondIncome / maxIncome) * 100 : 0;

  const firstExpense = firstMonthTotal.expense;
  const secondExpense = secondMonthTotal.expense;

  const expenseDiff = subtractAmounts(secondExpense, firstExpense);

  const maxExpense = Math.max(firstExpense, secondExpense);

  const firstExpenseWidth = maxExpense ? (firstExpense / maxExpense) * 100 : 0;
  const secondExpenseWidth = maxExpense ? (secondExpense / maxExpense) * 100 : 0;

  const firstBalance = subtractAmounts(firstIncome, firstExpense);
  const secondBalance = subtractAmounts(secondIncome, secondExpense);

  const balanceDiff = subtractAmounts(secondBalance, firstBalance);

  const maxBalance = Math.max(Math.abs(firstBalance), Math.abs(secondBalance));

  //50 instead of 100
  //half of the range is for positive values and the other half is for negative values.
  const firstBalanceWidth = maxBalance ? (Math.abs(firstBalance) / maxBalance) * 50 : 0;

  const secondBalanceWidth = maxBalance ? (Math.abs(secondBalance) / maxBalance) * 50 : 0;

  return (
    <div className={s.comparison}>
      <div className={s.comparisonContainer}>
        <ComparisonHeader title="Income" diff={incomeDiff} currency={currency} />

        <ComparisonBarRow
          month={firstMonth}
          amount={firstIncome}
          width={firstIncomeWidth}
          color={s.firstColor}
          currency={currency}
        />

        <ComparisonBarRow
          month={secondMonth}
          amount={secondIncome}
          width={secondIncomeWidth}
          color={s.secondColor}
          currency={currency}
        />
      </div>

      <div className={s.comparisonContainer}>
        <ComparisonHeader
          title="Expense"
          diff={expenseDiff}
          currency={currency}
          isExpense
        />

        <ComparisonBarRow
          month={firstMonth}
          amount={firstExpense}
          width={firstExpenseWidth}
          color={s.firstColor}
          currency={currency}
        />

        <ComparisonBarRow
          month={secondMonth}
          amount={secondExpense}
          width={secondExpenseWidth}
          color={s.secondColor}
          currency={currency}
        />
      </div>

      <div className={s.comparisonContainer}>
        <ComparisonHeader title="Balance" diff={balanceDiff} currency={currency} />

        <ComparisonBarRow
          month={firstMonth}
          amount={firstBalance}
          width={firstBalanceWidth}
          color={s.firstColor}
          isBalance
          currency={currency}
        />

        <ComparisonBarRow
          month={secondMonth}
          amount={secondBalance}
          width={secondBalanceWidth}
          color={s.secondColor}
          isBalance
          currency={currency}
        />
      </div>
    </div>
  );
};

export default Comparison;
