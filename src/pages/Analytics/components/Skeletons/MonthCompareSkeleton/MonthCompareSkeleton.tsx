import Skeleton from "../../../../../features/components/Skeleton/Skeleton";
import s from "../../MonthCompare/MonthCompare.module.css";

const MonthCompareSkeleton = () => {
  return (
    <div className={s.container}>
      <Skeleton width={160} height={24} borderRadius={8} />

      <div className={s.selects}>
        <div className={s.field}>
          <Skeleton width={85} height={14} borderRadius={8} />
          <Skeleton height={44} borderRadius={12} />
        </div>

        <div className={s.field}>
          <Skeleton width={100} height={14} borderRadius={8} />
          <Skeleton height={44} borderRadius={12} />
        </div>
      </div>

      <div className={s.empty}>
        <Skeleton width={220} height={14} borderRadius={8} />
      </div>
    </div>
  );
};

export default MonthCompareSkeleton;
