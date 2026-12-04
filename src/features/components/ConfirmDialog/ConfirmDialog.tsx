import { AlertDialog } from "radix-ui";
import s from "./ConfirmDialog.module.css";
import type { FC, ReactElement } from "react";
import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";

type Props = {
  open: boolean;
  title: string;
  description?: string;
  confirmText: string;
  trigger: ReactElement;
  loading?: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
};

const ConfirmDialog: FC<Props> = ({
  open,
  title,
  description,
  confirmText = "Yes",
  trigger,
  loading,
  onOpenChange,
  onConfirm,
}) => {
  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(value) => {
        if (!loading) onOpenChange(value);
      }}
    >
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>

      <AlertDialog.Portal>
        <AlertDialog.Overlay className={s.overlay} />

        <AlertDialog.Content className={s.content}>
          <AlertDialog.Title className={s.title}>{title}</AlertDialog.Title>

          <AlertDialog.Description className={s.description}>
            {description}
          </AlertDialog.Description>

          <div className={s.actions}>
            <AlertDialog.Cancel className={s.cancelBtn} disabled={loading}>
              Cancel
            </AlertDialog.Cancel>

            <button
              type="button"
              className={s.confirmBtn}
              onClick={onConfirm}
              disabled={loading}
            >
              {confirmText}
              {loading && (
                <Ring
                  size="10"
                  stroke="2"
                  bgOpacity="0"
                  speed="2"
                  color="var(--color-bg-secondary)"
                />
              )}
            </button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

export default ConfirmDialog;
