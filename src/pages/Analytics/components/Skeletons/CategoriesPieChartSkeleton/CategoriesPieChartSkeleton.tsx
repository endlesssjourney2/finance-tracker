import s from "./CategoriesPieChartSkeleton.module.css";
import Skeleton from "../../../../../features/components/Skeleton/Skeleton";

const CategoriesPieChartSkeleton = () => {
  return (
    <div className={s.container}>
      <div className={s.header}>
        <Skeleton width={120} height={24} borderRadius={8} />
        <Skeleton width={180} height={36} borderRadius={12} />
      </div>

      <div className={s.chart}>
        <div className={s.legend}>
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton width={70} height={12} borderRadius={4} key={i} />
          ))}
        </div>

        <div className={s.circle}>
          <Skeleton width="100%" height="100%" borderRadius="50%" />
        </div>
      </div>
    </div>
  );
};

export default CategoriesPieChartSkeleton;
