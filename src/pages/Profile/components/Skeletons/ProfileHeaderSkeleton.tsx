import Skeleton from "../../../../features/components/Skeleton/Skeleton";
import s from "../ProfileHeader/ProfileHeader.module.css";
import styles from "./Skeletons.module.css";

const ProfileHeaderSkeleton = () => {
  return (
    <div className={s.container}>
      <div className={s.profile}>
        <div className={s.avatar}>
          <Skeleton width={110} height={110} borderRadius={"50%"} />
        </div>
        <div className={s.info}>
          <Skeleton width={220} height={25} borderRadius={8} />
          <Skeleton width={190} height={20} borderRadius={8} />
          <Skeleton width={180} height={20} borderRadius={8} />
        </div>
      </div>
      <div className={styles.actions}>
        <Skeleton width={150} height={44} borderRadius={14} />
        <Skeleton width={150} height={44} borderRadius={14} />
      </div>
    </div>
  );
};

export default ProfileHeaderSkeleton;
