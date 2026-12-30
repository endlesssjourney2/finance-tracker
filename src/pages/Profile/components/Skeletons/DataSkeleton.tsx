import Skeleton from "../../../../features/components/Skeleton/Skeleton";
import s from "../Data/Data.module.css";

const DataSkeleton = () => {
  return (
    <div className={s.container}>
      <Skeleton width={210} height={30} borderRadius={8} />
      <div className={s.actions}>
        <div className={s.action}>
          <div className={s.left}>
            <Skeleton width={210} height={25} borderRadius={12} />
          </div>
          <Skeleton width={120} height={35} borderRadius={12} />
        </div>
        <div className={s.action}>
          <div className={s.left}>
            <Skeleton width={190} height={25} borderRadius={12} />
          </div>
          <Skeleton width={80} height={35} borderRadius={12} />
        </div>
        <div className={s.action}>
          <div className={s.left}>
            <Skeleton width={215} height={25} borderRadius={12} />
          </div>
          <Skeleton width={160} height={35} borderRadius={12} />
        </div>
      </div>
    </div>
  );
};

export default DataSkeleton;
