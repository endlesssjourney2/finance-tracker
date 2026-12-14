import Skeleton from "../../../../../features/components/Skeleton/Skeleton";
import s from "./BarChart.module.css";

const SavingsRateBarChartSkeleton = () => {
  return (
    <div className={s.container}>
      <Skeleton width={150} height={24} borderRadius={8} />

      <div className={s.chart}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className={s.column}>
            <div className={s.bars}>
              <Skeleton width="60%" height="80%" borderRadius={12} />
            </div>
            <Skeleton width={40} height={12} borderRadius={8} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavingsRateBarChartSkeleton;
