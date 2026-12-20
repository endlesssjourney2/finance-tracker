import type { User } from "@supabase/supabase-js";
import type { Profile } from "../../../../types/Profile";
import s from "./ProfileHeader.module.css";
import { type FC } from "react";
import dayjs from "dayjs";
import DisplayName from "./components/DisplayName/DisplayName";
import AvatarActions from "./components/AvatarActions/AvatarActions";
import Avatar from "../../../../features/components/Avatar/Avatar";

type Props = {
  profile: Profile;
  user: User;
  updateDisplayName: (displayName: string) => Promise<void>;
  updateDisplayNameLoading?: boolean;
  changeAvatar: (file: File) => Promise<void>;
  changeAvatarLoading?: boolean;
  removeAvatar: () => Promise<void>;
  removeAvatarLoading?: boolean;
};

const ProfileHeader: FC<Props> = ({
  profile,
  user,
  updateDisplayName,
  updateDisplayNameLoading,
  changeAvatar,
  changeAvatarLoading,
  removeAvatar,
  removeAvatarLoading,
}) => {
  return (
    <div className={s.container}>
      <div className={s.profile}>
        <Avatar
          displayName={profile.display_name}
          avatarPath={profile.avatar_path}
          size={110}
        />
        <div className={s.info}>
          <DisplayName
            displayName={profile.display_name}
            updateDisplayName={updateDisplayName}
            loading={updateDisplayNameLoading}
          />
          <span className={s.email}>{user.email}</span>
          <span className={s.joined}>
            Joined {dayjs(user.created_at).format("D MMMM YYYY")}
          </span>
        </div>
      </div>
      <AvatarActions
        avatarPath={profile.avatar_path}
        changeAvatar={changeAvatar}
        changeAvatarLoading={changeAvatarLoading}
        removeAvatar={removeAvatar}
        removeAvatarLoading={removeAvatarLoading}
      />
    </div>
  );
};

export default ProfileHeader;
