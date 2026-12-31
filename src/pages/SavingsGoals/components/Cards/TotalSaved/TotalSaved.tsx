import type { FC } from "react";
import s from "../Cards.module.css";
import { IconWallet } from "@tabler/icons-react";
import type { Currency, TotalSavedByCurrency } from "../../../../../types/Currency";
import { formatCurrency } from "../../../../../helpers/formatCurrency";

type Props = {
  totalSaved: TotalSavedByCurrency;
};

const TotalSaved: FC<Props> = ({ totalSaved }) => {
  const amounts = Object.entries(totalSaved) as [Currency, number][];

  return (
    <div className={s.card}>
      <div className={s.top}>
        <span>Total saved</span>
        <div className={s.icon}>
          <IconWallet size={22} />
        </div>
      </div>

      <div className={s.savedAmounts}>
        {amounts.length === 0 && <span className={s.amount}>0</span>}

        {amounts.map(([currency, amount]) => (
          <span key={currency} className={s.amount}>
            {formatCurrency(amount, currency)}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TotalSaved;
