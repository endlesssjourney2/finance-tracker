import { useState, type FC } from "react";
import s from "./CheckEmail.module.css";
import { IconArrowLeft, IconMailCheck, IconRefresh } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { supabase } from "../../../../supabase";
import { toast } from "sonner";
import Loader from "../../../../features/components/Loader/Loader";
import useResendTimer from "../../../../hooks/useResendTimer";

type Props = {
  email: string;
  onBack: () => void;
  initialTimer?: number;
  type?: "signup" | "recovery";
};

const CheckEmail: FC<Props> = ({ email, onBack, initialTimer, type = "signup" }) => {
  const [loading, setLoading] = useState(false);

  const { timer, restartTimer } = useResendTimer(initialTimer);

  const isRecovery = type === "recovery";

  const handleResend = async () => {
    if (loading || timer > 0) return;

    setLoading(true);

    try {
      const { error } = isRecovery
        ? await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
          })
        : await supabase.auth.resend({
            type: "signup",
            email,
            options: {
              emailRedirectTo: window.location.origin,
            },
          });

      if (error) throw error;

      restartTimer();
      toast.success(
        isRecovery
          ? "If an account exists, a reset link has been sent"
          : "If confirmation is required, a link will be sent to your email",
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to resend email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={s.container}>
      <div className={s.content}>
        <div className={s.icon}>
          <IconMailCheck size={36} />
        </div>
        <h2 className={s.title}>Check your email</h2>
        <p className={s.description}>
          {isRecovery
            ? "If an account exists, a password reset link will be sent to"
            : "If confirmation is required, a link will be sent to"}
        </p>
        <span className={s.email}>{email}</span>
        <button
          type="button"
          className={s.resendBtn}
          onClick={handleResend}
          disabled={loading || timer > 0}
        >
          {loading ? (
            <>
              <Loader />
              Sending
            </>
          ) : timer > 0 ? (
            `Resend email in ${timer}s`
          ) : (
            <>
              <IconRefresh size={18} />
              Resend email
            </>
          )}
        </button>
        <button type="button" className={s.backBtn} onClick={onBack} disabled={loading}>
          Use a different email
        </button>
        <Link to="/signin" className={s.link}>
          <IconArrowLeft size={16} />
          Back to sign in
        </Link>
      </div>
    </div>
  );
};

export default CheckEmail;
