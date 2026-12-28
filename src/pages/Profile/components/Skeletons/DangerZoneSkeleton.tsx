import Skeleton from "../../../../features/components/Skeleton/Skeleton";
import s from "../DangerZone/DangerZone.module.css";

const DangerZoneSkeleton = () => {
  return (
    <div className={s.container}>
      <Skeleton width={250} height={30} borderRadius={8} />
      <div className={s.action}>
        <div className={s.left}>
          <Skeleton width={250} height={25} borderRadius={12} />
        </div>
        <Skeleton width={140} height={35} borderRadius={12} />
      </div>
    </div>
  );
};

export default DangerZoneSkeleton;
