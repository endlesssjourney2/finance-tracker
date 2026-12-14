import RecentTransactionsSkeleton from "./RecentTransactionsSkeleton";
import TotalCardsSkeleton from "./TotalCardsSkeleton";
import TotalMonthlySkeleton from "./TotalMonthlySkeleton";
import s from "../../Dashboard.module.css";

const DashboardSkeleton = () => {
  return (
    <div className={s.main} aria-busy="true">
      <h2 className={s.title}>Overview</h2>

      <div className={s.cards}>
        <TotalCardsSkeleton />
      </div>

      <TotalMonthlySkeleton />

      <RecentTransactionsSkeleton />
    </div>
  );
};

export default DashboardSkeleton;
