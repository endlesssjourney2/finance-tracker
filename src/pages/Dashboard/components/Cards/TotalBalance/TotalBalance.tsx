import type { FC } from "react";
import s from "../Card.module.css";
import { IconWallet } from "@tabler/icons-react";

type Props = {
  totalBalance: number;
};

const TotalBalance: FC<Props> = ({ totalBalance }) => {
  return (
    <div className={s.card}>
      <span className={s.top}>
        <span>Total balance</span>
        <div className={s.balanceIcon}>
          <IconWallet size={22} />
        </div>
      </span>
      <span className={s.amount}>{totalBalance}</span>
      <span className={s.bottom}>All time</span>
    </div>
  );
};

export default TotalBalance;
