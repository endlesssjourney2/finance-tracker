import { AlertDialog } from "radix-ui";
import s from "./RemoveAllTransactionsModal.module.css";
import { useState, type FC, type ReactElement } from "react";
import { IconAlertTriangle } from "@tabler/icons-react";
import Loader from "../../../../../../features/components/Loader/Loader";

type Props = {
  loading: boolean;
  onConfirm: () => Promise<void>;
  trigger: ReactElement;
};

const RemoveAllTransactionsModal: FC<Props> = ({ loading, onConfirm, trigger }) => {
  const [confirmation, setConfirmation] = useState("");
  const [open, setOpen] = useState(false);

  const handleRemoveAll = async () => {
    if (loading || confirmation !== "REMOVE") return;

    try {
      await onConfirm();
      setOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (loading) return;

        if (nextOpen) setConfirmation("");

        setOpen(nextOpen);
      }}
    >
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>

      <AlertDialog.Portal>
        <AlertDialog.Overlay className={s.overlay} />

        <AlertDialog.Content className={s.content} aria-busy={loading}>
          <div className={s.header}>
            <span className={s.icon}>
              <IconAlertTriangle size={22} aria-hidden="true" />
            </span>
            <AlertDialog.Title className={s.title}>
              Remove all transactions?
            </AlertDialog.Title>
          </div>

          <AlertDialog.Description className={s.description}>
            This will permanently remove all your income and expense transactions.
            <strong>This action cannot be undone.</strong>
          </AlertDialog.Description>

          <label className={s.field}>
            <span>
              Type <strong>REMOVE</strong> to confirm
            </span>
            <input
              className={s.input}
              type="text"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              disabled={loading}
            />
          </label>

          <div className={s.actions}>
            <AlertDialog.Cancel asChild>
              <button type="button" className={s.cancelBtn} disabled={loading}>
                Cancel
              </button>
            </AlertDialog.Cancel>

            <button
              type="button"
              className={s.confirmBtn}
              onClick={handleRemoveAll}
              disabled={loading || confirmation !== "REMOVE"}
            >
              {loading ? (
                <>
                  <Loader color="var(--color-bg)" />
                  Removing...
                </>
              ) : (
                "Remove all transactions"
              )}
            </button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

export default RemoveAllTransactionsModal;
