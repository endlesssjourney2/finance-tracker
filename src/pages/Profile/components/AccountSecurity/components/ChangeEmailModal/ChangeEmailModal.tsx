import { useEffect, useState, type FC, type ReactElement, type SubmitEvent } from "react";
import { Dialog } from "radix-ui";
import { IconMail, IconX } from "@tabler/icons-react";
import { toast } from "sonner";

import s from "./ChangeEmailModal.module.css";
import { useAuth } from "../../../../../../context/AuthContext";
import { supabase } from "../../../../../../supabase";
import Loader from "../../../../../../features/components/Loader/Loader";

type Props = {
  trigger: ReactElement;
};

const ChangeEmailModal: FC<Props> = ({ trigger }) => {
  const { user } = useAuth();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [editing, setEditing] = useState(false);
  const [timer, setTimer] = useState(0);

  const currentEmail = user?.email ?? "";
  const pendingEmail = user?.new_email ?? "";
  const showConfirmation = Boolean(pendingEmail) && !editing;

  useEffect(() => {
    if (timer <= 0) return;

    const timeout = setTimeout(() => setTimer((prev) => prev - 1), 1000);
    return () => clearTimeout(timeout);
  }, [timer]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (loading) return;

    setOpen(nextOpen);
    setNewEmail("");
    setEditing(false);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading || !currentEmail) return;

    const email = newEmail.trim();

    if (!email || email.toLowerCase() === currentEmail.toLowerCase()) {
      toast.error("Enter a different email address");
      return;
    }

    if (email.toLowerCase() === pendingEmail.toLowerCase()) {
      setEditing(false);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.updateUser(
        { email },
        { emailRedirectTo: `${window.location.origin}/profile` },
      );

      if (error?.code === "email_exists") {
        toast.error("This email address is already taken");
        return;
      }

      if (error) throw error;

      setNewEmail("");
      setEditing(false);

      if (data.user.email?.toLowerCase() === email.toLowerCase()) {
        setOpen(false);
        toast.success("Email address updated");
        return;
      }

      setTimer(60);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to change email");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (loading || timer > 0 || !currentEmail || !pendingEmail) return;

    setLoading(true);

    try {
      const { error } = await supabase.auth.resend({
        type: "email_change",
        email: currentEmail,
        options: { emailRedirectTo: `${window.location.origin}/profile` },
      });

      if (error) throw error;

      setTimer(60);
      toast.success("Check both inboxes for the latest confirmation links");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to resend emails");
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
            <Dialog.Title className={s.title} aria-live="polite">
              {showConfirmation ? "Check both inboxes" : "Change email"}
            </Dialog.Title>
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
            {showConfirmation
              ? "Open the latest link in each inbox. Your current email stays active until you confirm both links."
              : "We'll send a confirmation link to both emails."}
          </Dialog.Description>

          <div className={s.address}>
            <span>Current email</span>
            <strong>{currentEmail}</strong>
          </div>

          {showConfirmation ? (
            <div className={s.form} aria-busy={loading}>
              <div className={s.address}>
                <span>New email</span>
                <strong>{pendingEmail}</strong>
              </div>

              <button
                type="button"
                className={s.otherEmail}
                onClick={() => {
                  setNewEmail(pendingEmail);
                  setEditing(true);
                }}
                disabled={loading}
              >
                Use a different email
              </button>

              <div className={s.actions}>
                <Dialog.Close asChild>
                  <button type="button" className={s.cancelBtn} disabled={loading}>
                    Close
                  </button>
                </Dialog.Close>
                <button
                  type="button"
                  className={s.submitBtn}
                  onClick={handleResend}
                  disabled={loading || timer > 0}
                >
                  {timer > 0 ? `Resend in ${timer}s` : "Resend emails"}
                  {loading && <Loader />}
                </button>
              </div>
            </div>
          ) : (
            <form className={s.form} onSubmit={handleSubmit} aria-busy={loading}>
              <label className={s.field}>
                New email address
                <span className={s.inputContainer}>
                  <IconMail size={18} className={s.inputIcon} aria-hidden="true" />
                  <input
                    className={s.input}
                    type="email"
                    autoComplete="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="Enter your new email"
                    disabled={loading}
                    required
                  />
                </span>
              </label>

              <div className={s.actions}>
                <Dialog.Close asChild>
                  <button type="button" className={s.cancelBtn} disabled={loading}>
                    Cancel
                  </button>
                </Dialog.Close>
                <button
                  type="submit"
                  className={s.submitBtn}
                  disabled={loading || !currentEmail}
                >
                  Send confirmation
                  {loading && <Loader />}
                </button>
              </div>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ChangeEmailModal;
