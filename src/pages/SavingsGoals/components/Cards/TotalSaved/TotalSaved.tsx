import type { FC } from "react";
import s from "../Cards.module.css";
import { IconWallet } from "@tabler/icons-react";

type Props = {
  totalSaved: number;
};

const TotalSaved: FC<Props> = ({ totalSaved }) => {
  return (
    <div className={s.card}>
      <div className={s.top}>
        <span>Total saved</span>
        <div className={s.icon}>
          <IconWallet size={22} />
        </div>
      </div>
      <span className={s.amount}>{totalSaved.toFixed(2)}</span>
    </div>
  );
};

export default TotalSaved;
