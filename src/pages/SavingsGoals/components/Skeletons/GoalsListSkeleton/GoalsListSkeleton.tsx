import Skeleton from "../../../../../features/components/Skeleton/Skeleton";
import s from "../../GoalsList/GoalsList.module.css";

const GoalsListSkeleton = () => {
  return (
    <div className={s.container}>
      <div className={s.header}>
        <h2 className={s.title}>Your goals</h2>
        <Skeleton width={22} height={22} borderRadius={100} />
      </div>

      <div className={s.list}>
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className={s.itemSkeleton}>
            <div className={s.itemHeader}>
              <Skeleton width="50%" height={19} borderRadius={12} />
            </div>

            <div className={s.info}>
              <Skeleton width="30%" height={14} borderRadius={8} />
              <Skeleton width={25} height={14} borderRadius={8} />
            </div>

            <Skeleton height={8} borderRadius={100} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalsListSkeleton;
