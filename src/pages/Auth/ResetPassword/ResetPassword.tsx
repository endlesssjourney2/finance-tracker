import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, type SubmitEvent } from "react";
import { toast } from "sonner";
import { createRecoveryClient } from "../../../supabase";
import s from "./ResetPassword.module.css";
import Loader from "../../../features/components/Loader/Loader";
import {
  IconCircle,
  IconCircleCheck,
  IconLinkOff,
  IconLockOpen,
} from "@tabler/icons-react";
import PasswordInput from "../../../features/components/PasswordInput/PasswordInput";
import { MIN_PASSWORD_LENGTH } from "../../../constants/passwordLength";

const ResetPassword = () => {
  const navigate = useNavigate();

  const { hash } = useLocation();
  const tokenHash = new URLSearchParams(hash.slice(1)).get("token_hash");
  const [recoveryClient] = useState(createRecoveryClient);
  const [verifiedToken, setVerifiedToken] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const isPasswordValid = password.length >= MIN_PASSWORD_LENGTH;

  const isPasswordsMatch = password.length > 0 && password === confirmPassword;

  const validate = () => {
    if (!password || !confirmPassword) {
      toast.error("Please fill in all fields");
      return false;
    }

    if (!isPasswordValid) {
      toast.error(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long`);
      return false;
    }

    if (!isPasswordsMatch) {
      toast.error("Passwords do not match");
      return false;
    }

    return true;
  };

  const handleResetPassword = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading || !tokenHash || !validate()) return;

    setLoading(true);

    try {
      if (verifiedToken !== tokenHash) {
        const { error } = await recoveryClient.auth.verifyOtp({
          token_hash: tokenHash,
          type: "recovery",
        });

        if (error?.code === "otp_expired") {
          navigate("/reset-password", { replace: true });
          return;
        }

        if (error) throw error;

        setVerifiedToken(tokenHash);
      }

      const { error } = await recoveryClient.auth.updateUser({
        password,
      });

      if (error) throw error;

      const { error: signOutError } = await recoveryClient.auth.signOut({
        scope: "local",
      });

      if (signOutError) console.error(signOutError);

      toast.success("Password updated successfully");

      navigate("/signin", { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  if (!tokenHash) {
    return (
      <div className={s.container}>
        <div className={s.content}>
          <div className={`${s.icon} ${s.errorIcon}`}>
            <IconLinkOff size={36} stroke={1.7} />
          </div>
          <h2 className={s.title}>Invalid reset link</h2>
          <p className={s.description}>
            This password reset link is invalid or has expired. Please request a new one
            to continue.
          </p>
          <Link className={s.submitBtn} to="/forgot-password">
            Request a new link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={s.container}>
      <div className={s.content}>
        <div className={s.icon}>
          <IconLockOpen size={36} stroke={1.7} />
        </div>

        <h2 className={s.title}>Reset password</h2>

        <p className={s.description}>Enter your new password for your account.</p>

        <form className={s.form} onSubmit={handleResetPassword} noValidate>
          <PasswordInput
            value={password}
            onChange={setPassword}
            label="New password"
            placeholder="Enter new password"
            disabled={loading}
          />
          <PasswordInput
            value={confirmPassword}
            onChange={setConfirmPassword}
            label="Confirm password"
            placeholder="Confirm new password"
            disabled={loading}
          />
          <div className={s.requirements}>
            <div className={`${s.requirement} ${isPasswordValid ? s.valid : ""}`}>
              {isPasswordValid ? <IconCircleCheck size={17} /> : <IconCircle size={17} />}
              At least {MIN_PASSWORD_LENGTH} characters
            </div>

            <div className={`${s.requirement} ${isPasswordsMatch ? s.valid : ""}`}>
              {isPasswordsMatch ? (
                <IconCircleCheck size={17} />
              ) : (
                <IconCircle size={17} />
              )}
              Passwords match
            </div>
          </div>

          <button type="submit" className={s.submitBtn} disabled={loading}>
            Reset password
            {loading && <Loader />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
