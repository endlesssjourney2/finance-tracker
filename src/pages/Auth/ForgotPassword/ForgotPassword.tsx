import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "../../../supabase";
import Loader from "../../../features/components/Loader/Loader";
import s from "./ForgotPassword.module.css";
import { Link } from "react-router-dom";
import CheckEmail from "../components/CheckEmail/CheckEmail";
import { IconArrowLeft, IconLockQuestion, IconMail } from "@tabler/icons-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);

  const handleForgotPassword = async () => {
    if (loading) return;

    if (!email.trim()) {
      toast.error("Enter your email address");
      return;
    }
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;
      setIsEmailSent(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  if (isEmailSent) {
    return (
      <CheckEmail
        email={email.trim()}
        onBack={() => setIsEmailSent(false)}
        type="recovery"
      />
    );
  }

  return (
    <div className={s.container}>
      <div className={s.content}>
        <div className={s.icon}>
          <IconLockQuestion size={36} stroke={1.7} />
        </div>
        <h2 className={s.title}>Forgot password?</h2>
        <p className={s.description}>
          Enter your email address to receive a password reset link.
        </p>

        <form
          className={s.form}
          onSubmit={(e) => {
            e.preventDefault();
            handleForgotPassword();
          }}
          noValidate
        >
          <label className={s.field}>
            Email address
            <span className={s.inputContainer}>
              <IconMail size={18} className={s.inputIcon} />

              <input
                className={s.input}
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </span>
          </label>

          <button type="submit" className={s.submitBtn} disabled={loading}>
            Send reset link
            {loading && <Loader />}
          </button>
        </form>

        <Link to="/signin" className={s.link}>
          <IconArrowLeft size={17} />
          Back to sign in
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
