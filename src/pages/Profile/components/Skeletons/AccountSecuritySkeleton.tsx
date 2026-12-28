import Skeleton from "../../../../features/components/Skeleton/Skeleton";
import s from "../AccountSecurity/AccountSecurity.module.css";
import styles from "./Skeletons.module.css";

const AccountSecuritySkeleton = () => {
  return (
    <div className={s.container}>
      <Skeleton width={200} height={30} borderRadius={8} />
      <div className={styles.actions}>
        <Skeleton width={"100%"} height={50} borderRadius={12} />
        <Skeleton width={"100%"} height={50} borderRadius={12} />
        <Skeleton width={"100%"} height={50} borderRadius={12} />
      </div>
    </div>
  );
};

export default AccountSecuritySkeleton;
