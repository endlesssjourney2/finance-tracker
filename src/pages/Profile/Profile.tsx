import { useAuth } from "../../context/AuthContext";
import useProfile from "../../hooks/useProfile";
import AccountSecurity from "./components/AccountSecurity/AccountSecurity";
import ProfileHeader from "./components/ProfileHeader/ProfileHeader";
import s from "./Profile.module.css";

const Profile = () => {
  const { user } = useAuth();
  const {
    profile,
    isProfileLoading,
    updateDisplayName,
    isUpdateDisplayNameLoading,
    changeAvatar,
    isChangeAvatarLoading,
    removeAvatar,
    isRemoveAvatarLoading,
  } = useProfile();

  ///temporary
  if (isProfileLoading) return <div>Loading</div>;

  if (!profile || !user) return <div>Profile unavailable</div>;
  ///

  return (
    <div className={s.profile}>
      <h2 className={s.title}>Profile</h2>
      <ProfileHeader
        profile={profile}
        user={user}
        updateDisplayName={updateDisplayName}
        updateDisplayNameLoading={isUpdateDisplayNameLoading}
        changeAvatar={changeAvatar}
        changeAvatarLoading={isChangeAvatarLoading}
        removeAvatar={removeAvatar}
        removeAvatarLoading={isRemoveAvatarLoading}
      />
      <AccountSecurity />
    </div>
  );
};

export default Profile;
