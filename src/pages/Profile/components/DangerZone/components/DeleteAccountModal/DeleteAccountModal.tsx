import { AlertDialog } from "radix-ui";
import { useState, type FC, type ReactElement } from "react";
import s from "./DeleteAccountModal.module.css";
import { supabase } from "../../../../../../supabase";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import Loader from "../../../../../../features/components/Loader/Loader";

type Props = {
  trigger: ReactElement;
};

const DeleteAccountModal: FC<Props> = ({ trigger }) => {
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState("");

  const handleDelete = async () => {
    if (loading || confirmation !== "DELETE") return;
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("delete-account", {
        body: { confirmation },
      });

      if (error || data?.deleted !== true) {
        toast.error("Could not confirm account deletion");
        return;
      }
      setOpen(false);
      queryClient.clear();

      try {
        const { error } = await supabase.auth.signOut({ scope: "local" });
        if (error) throw error;
        toast.success("Account deleted successfully");
      } catch {
        toast.warning("Account deleted. Please refresh the page.");
      }
    } catch {
      toast.error("Could not confirm account deletion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (loading) return;

        setConfirmation("");

        setOpen(nextOpen);
      }}
    >
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className={s.overlay} />
        <AlertDialog.Content className={s.content} aria-busy={loading}>
          <AlertDialog.Title className={s.title}>Delete your account?</AlertDialog.Title>
          <AlertDialog.Description className={s.description}>
            Your profile, transactions and savings goals will be permanently deleted.
            <strong>This action cannot be undone.</strong>
          </AlertDialog.Description>
          <label className={s.field}>
            <span>
              Type <strong>DELETE</strong> to confirm
            </span>
            <input
              className={s.input}
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              disabled={loading}
            />
          </label>
          <div className={s.actions}>
            <AlertDialog.Cancel className={s.cancelBtn} disabled={loading}>
              Cancel
            </AlertDialog.Cancel>
            <button
              type="button"
              className={s.confirmBtn}
              disabled={loading || confirmation !== "DELETE"}
              onClick={handleDelete}
            >
              {loading && <Loader color="var(--color-bg)" />}
              {loading ? "Deleting..." : "Delete account"}
            </button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

export default DeleteAccountModal;
