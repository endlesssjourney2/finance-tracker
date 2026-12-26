import { useState, type FC } from "react";
import type { MonthlyTotal } from "../../../../types/Analytics";
import s from "./MonthCompare.module.css";
import dayjs from "dayjs";
import Comparison from "./components/Comparison/Comparison";
import { IconArrowsDiff } from "@tabler/icons-react";
import type { Currency } from "../../../../types/Currency";

type Props = {
  allMonthlyTotals: MonthlyTotal[];
  currency: Currency;
};

const MonthCompare: FC<Props> = ({ allMonthlyTotals, currency }) => {
  const [firstMonth, setFirstMonth] = useState("");
  const [secondMonth, setSecondMonth] = useState("");

  const firstMonthTotal = allMonthlyTotals.find((v) => v.date === firstMonth);
  const secondMonthTotal = allMonthlyTotals.find((v) => v.date === secondMonth);

  const handleSwap = () => {
    if (!firstMonth || !secondMonth) return;

    setFirstMonth(secondMonth);
    setSecondMonth(firstMonth);
  };

  return (
    <div className={s.container}>
      <div className={s.header}>
        <h2 className={s.title}>Compare months</h2>
        <div className={s.infoContainer}>
          {firstMonth && (
            <div className={s.info}>
              {firstMonth} <div className={`${s.circle} ${s.firstColor}`} />
            </div>
          )}
          {secondMonth && (
            <div className={s.info}>
              {secondMonth} <div className={`${s.circle} ${s.secondColor}`} />
            </div>
          )}
        </div>
      </div>

      <div className={s.selects}>
        <label className={s.field}>
          First month
          <select
            className={s.select}
            value={firstMonth}
            onChange={(e) => setFirstMonth(e.target.value)}
          >
            <option value="" disabled>
              Select month
            </option>

            {allMonthlyTotals.map((v) => (
              <option key={v.date} value={v.date} disabled={secondMonth === v.date}>
                {dayjs(v.date).format("MMMM YYYY")}
              </option>
            ))}
          </select>
        </label>

        <button
          className={s.swap}
          onClick={handleSwap}
          disabled={!firstMonth || !secondMonth}
        >
          <IconArrowsDiff size={21} />
        </button>

        <label className={s.field}>
          Second month
          <select
            className={s.select}
            value={secondMonth}
            onChange={(e) => setSecondMonth(e.target.value)}
          >
            <option value="" disabled>
              Select month
            </option>

            {allMonthlyTotals.map((v) => (
              <option key={v.date} value={v.date} disabled={firstMonth === v.date}>
                {dayjs(v.date).format("MMMM YYYY")}
              </option>
            ))}
          </select>
        </label>
      </div>
      {allMonthlyTotals.length < 2 ? (
        <div className={s.empty}>At least two months with transactions are required</div>
      ) : firstMonthTotal && secondMonthTotal ? (
        <Comparison
          firstMonthTotal={firstMonthTotal}
          secondMonthTotal={secondMonthTotal}
          currency={currency}
        />
      ) : (
        <div className={s.empty}>Select two months to compare</div>
      )}
    </div>
  );
};

export default MonthCompare;
