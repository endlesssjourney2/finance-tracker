import type { FC } from "react";
import s from "./ErrorState.module.css";
import { IconAlertCircle, IconRefresh } from "@tabler/icons-react";
import Loader from "../Loader/Loader";

type Props = {
  title: string;
  description?: string;
  onRefetch: () => void;
  isRefetching?: boolean;
  compact?: boolean;
};

const ErrorState: FC<Props> = ({
  title,
  description = "Something went wrong. Please try again.",
  onRefetch,
  isRefetching = false,
  compact = false,
}) => {
  return (
    <div
      className={`${s.container} ${compact ? s.compact : ""}`}
      aria-busy={isRefetching}
    >
      <IconAlertCircle size={36} className={s.icon} />
      <h3 className={s.title}>{title}</h3>
      <span className={s.description}>{description}</span>
      <button type="button" className={s.btn} onClick={onRefetch} disabled={isRefetching}>
        {isRefetching ? (
          <Loader size={16} color="var(--color-text-primary)" />
        ) : (
          <IconRefresh size={16} />
        )}
        Try again
      </button>
    </div>
  );
};

export default ErrorState;
