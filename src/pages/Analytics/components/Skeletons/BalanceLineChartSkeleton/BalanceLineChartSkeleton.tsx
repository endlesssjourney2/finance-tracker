import Skeleton from "../../../../../features/components/Skeleton/Skeleton";
import s from "./BalanceLineChartSkeleton.module.css";

const BalanceLineChartSkeleton = () => {
  return (
    <div className={s.container}>
      <Skeleton width={150} height={24} borderRadius={8} />
      <div className={s.chart}>
        <div className={s.layout}>
          <div className={s.y}>
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton key={i} width={30} height={12} borderRadius={8} />
            ))}
          </div>
          <Skeleton height="100%" borderRadius={12} />
          <div className={s.x}>
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} width={30} height={12} borderRadius={8} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BalanceLineChartSkeleton;
