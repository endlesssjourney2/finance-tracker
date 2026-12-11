import s from "../TotalMonthly/TotalMonthly.module.css";
import Skeleton from "../../../../features/components/Skeleton/Skeleton";

const TotalMonthlySkeleton = () => {
  return (
    <div className={s.container}>
      <div className={s.header}>
        <Skeleton width={170} height={22} borderRadius={8} />
        <Skeleton width={130} height={20} borderRadius={8} />
      </div>

      {Array.from({ length: 2 }, (_, i) => (
        <div key={i} className={s.item}>
          <div className={s.itemHeader}>
            <Skeleton width={90} height={18} borderRadius={8} />
            <Skeleton width={100} height={22} borderRadius={8} />
          </div>
          <Skeleton height={10} borderRadius={100} />
        </div>
      ))}

      <div className={s.balance}>
        <Skeleton width={120} height={14} borderRadius={8} />
        <Skeleton width={140} height={32} borderRadius={12} />
      </div>
    </div>
  );
};

export default TotalMonthlySkeleton;
