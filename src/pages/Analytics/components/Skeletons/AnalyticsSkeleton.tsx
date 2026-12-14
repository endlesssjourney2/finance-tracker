import Skeleton from "../../../../features/components/Skeleton/Skeleton";
import BalanceLineChartSkeleton from "./BalanceLineChartSkeleton/BalanceLineChartSkeleton";
import SavingsRateBarChartSkeleton from "./BarCharts/SavingsRateBarChartSkeleton";
import TransactionsBarChartSkeleton from "./BarCharts/TransactionsBarChartSkeleton";
import CategoriesPieChartSkeleton from "./CategoriesPieChartSkeleton/CategoriesPieChartSkeleton";
import MonthCompareSkeleton from "./MonthCompareSkeleton/MonthCompareSkeleton";
import s from "../../Analytics.module.css";

const AnalyticsSkeleton = () => {
  return (
    <div className={s.analytics} aria-busy="true">
      <div className={s.header}>
        <h2 className={s.title}>Analytics</h2>
        <Skeleton width={160} height={42} borderRadius={12} />
      </div>

      <TransactionsBarChartSkeleton />

      <div className={s.charts}>
        <BalanceLineChartSkeleton />
        <CategoriesPieChartSkeleton />
      </div>

      <SavingsRateBarChartSkeleton />

      <MonthCompareSkeleton />
    </div>
  );
};

export default AnalyticsSkeleton;
