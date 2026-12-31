import { Dialog } from "radix-ui";
import s from "./ChangePasswordModal.module.css";
import PasswordInput from "../../../../../../features/components/PasswordInput/PasswordInput";
import { useState, type FC, type ReactElement, type SubmitEvent } from "react";
import { toast } from "sonner";
import { IconX } from "@tabler/icons-react";
import Loader from "../../../../../../features/components/Loader/Loader";
import { supabase } from "../../../../../../supabase";
import { MIN_PASSWORD_LENGTH } from "../../../../../../constants/passwordLength";

type Props = {
  trigger: ReactElement;
};

const ChangePasswordModal: FC<Props> = ({ trigger }) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currPassword, setCurrPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleCloseModal = () => {
    setOpen(false);
    setCurrPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (loading) return;

    if (nextOpen) setOpen(true);
    else handleCloseModal();
  };

  const validate = () => {
    if (!currPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all fields");
      return false;
    }

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      toast.error(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long`);
      return false;
    }

    if (newPassword === currPassword) {
      toast.error("Choose a different password");
      return false;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading || !validate()) return;

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        current_password: currPassword,
        password: newPassword,
      });

      if (error?.code === "current_password_invalid") {
        toast.error("Your current password is incorrect");
        return;
      }

      if (error) throw error;

      handleCloseModal();
      toast.success("Password changed successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className={s.overlay} />
        <Dialog.Content className={s.content}>
          <div className={s.header}>
            <Dialog.Title className={s.title}>Change password</Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className={s.closeIcon}
                aria-label="Close dialog"
                disabled={loading}
              >
                <IconX size={20} />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className={s.description}>
            Enter your current password and choose a new one
          </Dialog.Description>

          <form className={s.form} onSubmit={handleSubmit} aria-busy={loading} noValidate>
            <PasswordInput
              label="Current password"
              placeholder="Your current password"
              autoComplete="current-password"
              value={currPassword}
              onChange={setCurrPassword}
              disabled={loading}
            />

            <PasswordInput
              label="New password"
              placeholder="New password"
              autoComplete="new-password"
              value={newPassword}
              onChange={setNewPassword}
              disabled={loading}
            />

            <PasswordInput
              label="Confirm new password"
              placeholder="Repeat new password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              disabled={loading}
            />

            <div className={s.actions}>
              <Dialog.Close asChild>
                <button type="button" className={s.cancelBtn} disabled={loading}>
                  Cancel
                </button>
              </Dialog.Close>

              <button type="submit" className={s.submitBtn} disabled={loading}>
                Save changes
                {loading && <Loader />}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ChangePasswordModal;
