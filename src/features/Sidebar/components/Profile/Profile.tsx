import type { FC } from "react";
import type { Profile as ProfileType } from "../../../../types/Profile";
import s from "./Profile.module.css";

type Props = {
  profile: ProfileType;
};

const Profile: FC<Props> = ({ profile }) => {
  const firstLetter = profile.display_name.charAt(0).toUpperCase();

  return (
    <div className={s.profile}>
      <div className={s.circle}>{firstLetter}</div>
      <div className={s.displayName}>{profile.display_name}</div>
    </div>
  );
};

export default Profile;
