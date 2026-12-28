import s from "../../Profile.module.css";
import AccountSecuritySkeleton from "./AccountSecuritySkeleton";
import DangerZoneSkeleton from "./DangerZoneSkeleton";
import DataSkeleton from "./DataSkeleton";
import PreferencesSkeleton from "./PreferencesSkeleton";
import ProfileHeaderSkeleton from "./ProfileHeaderSkeleton";

const ProfileSkeleton = () => {
  return (
    <div className={s.profile}>
      <h2 className={s.title}>Profile</h2>
      <ProfileHeaderSkeleton />
      <AccountSecuritySkeleton />
      <PreferencesSkeleton />
      <DataSkeleton />
      <DangerZoneSkeleton />
    </div>
  );
};

export default ProfileSkeleton;
