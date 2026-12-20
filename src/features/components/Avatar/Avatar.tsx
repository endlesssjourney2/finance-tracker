import type { FC } from "react";
import { getAvatarUrl } from "../../../db/avatar";
import s from "./Avatar.module.css";

type Props = {
  avatarPath: string | null;
  displayName: string;
  size?: number;
};

const Avatar: FC<Props> = ({ displayName, avatarPath, size = 44 }) => {
  const firstLetter = displayName.charAt(0).toUpperCase();

  return (
    <div
      className={s.avatar}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
      }}
    >
      {avatarPath ? (
        <img className={s.avatarImage} src={getAvatarUrl(avatarPath)} alt="User avatar" />
      ) : (
        <span>{firstLetter}</span>
      )}
    </div>
  );
};

export default Avatar;
