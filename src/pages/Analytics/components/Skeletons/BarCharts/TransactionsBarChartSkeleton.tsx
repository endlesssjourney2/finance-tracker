import Skeleton from "../../../../../features/components/Skeleton/Skeleton";
import s from "./BarChart.module.css";

const TransactionsBarChartSkeleton = () => {
  return (
    <div className={s.container}>
      <Skeleton width={200} height={24} borderRadius={8} />
      <div className={s.legend}>
        <Skeleton width={80} height={15} borderRadius={12} />
        <Skeleton width={80} height={15} borderRadius={12} />
      </div>
      <div className={s.chart}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className={s.column}>
            <div className={s.bars}>
              <Skeleton width="40%" height="75%" borderRadius={12} />
              <Skeleton width="40%" height="50%" borderRadius={12} />
            </div>
            <Skeleton width={40} height={12} borderRadius={8} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionsBarChartSkeleton;
