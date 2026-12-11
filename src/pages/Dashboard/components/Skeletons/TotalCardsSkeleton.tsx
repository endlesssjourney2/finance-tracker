import Skeleton from "../../../../features/components/Skeleton/Skeleton";
import s from "../Cards/Card.module.css";

const TotalCardsSkeleton = () => {
  return (
    <>
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} className={s.card}>
          <div className={s.top}>
            <Skeleton width={110} height={14} borderRadius={8} />
            <Skeleton width={30} height={30} borderRadius={100} />
          </div>
          <Skeleton width="50%" height={36} borderRadius={8} />
          <Skeleton width={50} height={12} borderRadius={8} />
        </div>
      ))}
    </>
  );
};

export default TotalCardsSkeleton;
