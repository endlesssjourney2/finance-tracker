import Skeleton from "../../../../features/components/Skeleton/Skeleton";
import s from "../RecentTransactions/RecentTransactions.module.css";

const RecentTransactionsSkeleton = () => {
  return (
    <div className={s.container}>
      <div className={s.header}>
        <Skeleton width={190} height={20} borderRadius={8} />
        <Skeleton width={220} height={13} borderRadius={8} />
      </div>

      <ul className={s.list} aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <li key={i} className={s.item}>
            <div className={s.transaction}>
              <Skeleton width={30} height={30} borderRadius={100} />

              <div className={s.info}>
                <Skeleton width="30%" height={14} borderRadius={8} />
                <Skeleton width="20%" height={12} borderRadius={8} />
              </div>

              <div className={s.details}>
                <Skeleton width={85} height={16} borderRadius={12} />
                <Skeleton width={95} height={12} borderRadius={8} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentTransactionsSkeleton;
