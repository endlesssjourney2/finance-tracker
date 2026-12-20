import { useRef, useState, type ChangeEvent, type FC } from "react";
import ConfirmDialog from "../../../../../../features/components/ConfirmDialog/ConfirmDialog";
import s from "./AvatarActions.module.css";
import { toast } from "sonner";
import Loader from "../../../../../../features/components/Loader/Loader";
import { IconUpload } from "@tabler/icons-react";

type Props = {
  changeAvatar: (file: File) => Promise<void>;
  changeAvatarLoading: boolean;
  removeAvatar: () => Promise<void>;
  removeAvatarLoading: boolean;
  avatarPath: string | null;
};

const AvatarActions: FC<Props> = ({
  changeAvatar,
  changeAvatarLoading,
  removeAvatar,
  removeAvatarLoading,
  avatarPath,
}) => {
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [removeOpen, setRemoveOpen] = useState(false);
  const isAvatarLoading = removeAvatarLoading || changeAvatarLoading;

  const handleSelectAvatar = () => {
    avatarInputRef.current?.click();
  };

  const handleUpdateAvatar = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file || isAvatarLoading) return;

    e.target.value = "";

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must not exceed 2 MB");
      return;
    }

    try {
      await changeAvatar(file);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRemoveAvatar = async () => {
    if (isAvatarLoading) return;

    try {
      await removeAvatar();
      setRemoveOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={s.actions}>
      <input
        ref={avatarInputRef}
        type="file"
        accept=".jpeg,.jpg,.png,.webp"
        onChange={handleUpdateAvatar}
        disabled={isAvatarLoading}
        hidden
      />

      <button
        type="button"
        className={s.uploadBtn}
        onClick={handleSelectAvatar}
        disabled={isAvatarLoading}
      >
        {changeAvatarLoading ? <Loader /> : <IconUpload size={18} />}
        {avatarPath ? "Change photo" : "Upload photo"}
      </button>

      {avatarPath && (
        <ConfirmDialog
          open={removeOpen}
          onOpenChange={setRemoveOpen}
          trigger={
            <button type="button" className={s.removeBtn} disabled={isAvatarLoading}>
              Remove
            </button>
          }
          title="Remove profile photo?"
          description="Your profile photo will be removed."
          confirmText="Remove"
          onConfirm={handleRemoveAvatar}
          loading={removeAvatarLoading}
        />
      )}
    </div>
  );
};

export default AvatarActions;
