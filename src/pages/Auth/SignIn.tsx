import { useState } from "react";
import s from "./Auth.module.css";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "../../supabase";
import Loader from "../../features/components/Loader/Loader";
import CheckEmail from "./components/CheckEmail/CheckEmail";
import { IconMail } from "@tabler/icons-react";
import PasswordInput from "../../features/components/PasswordInput/PasswordInput";

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isEmailNotConfirmed, setIsEmailNotConfirmed] = useState(false);

  const handleSignIn = async () => {
    if (loading) return;

    if (!email.trim() || !password) return toast.error("Please fill in all fields");

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error?.code === "email_not_confirmed") {
        setIsEmailNotConfirmed(true);
        setPassword("");
        return;
      }

      if (error) throw error;

      if (data.user) {
        toast.success("Signed in successfully!");
        navigate("/", { replace: true });
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  if (isEmailNotConfirmed) {
    return (
      <CheckEmail
        email={email.trim()}
        onBack={() => setIsEmailNotConfirmed(false)}
        initialTimer={0}
      />
    );
  }

  return (
    <div className={s.auth}>
      <div className={s.content}>
        <div className={s.header}>
          <h2 className={s.title}>Welcome back</h2>
          <p className={s.description}>Sign in to manage your personal finances.</p>
        </div>

        <form
          className={s.form}
          onSubmit={(e) => {
            e.preventDefault();
            handleSignIn();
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
          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
            disabled={loading}
          />

          <Link className={s.forgotPassword} to="/forgot-password">
            Forgot password?
          </Link>
          <button type="submit" className={s.authBtn} disabled={loading}>
            Sign in
            {loading && <Loader />}
          </button>
        </form>
        <div className={s.info}>
          Don't have an account?
          <Link className={s.link} to="/signup">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
