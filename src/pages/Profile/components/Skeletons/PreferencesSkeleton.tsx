import Skeleton from "../../../../features/components/Skeleton/Skeleton";
import s from "../Preferences/Preferences.module.css";

const PreferencesSkeleton = () => {
  return (
    <div className={s.container}>
      <Skeleton width={130} height={30} borderRadius={8} />
      <div className={s.actions}>
        <div className={s.action}>
          <div className={s.left}>
            <Skeleton width={200} height={25} borderRadius={12} />
          </div>
          <Skeleton width={400} height={44} borderRadius={12} />
        </div>
        <div className={s.action}>
          <Skeleton width={"100%"} height={25} borderRadius={12} />
        </div>
      </div>
    </div>
  );
};

export default PreferencesSkeleton;
