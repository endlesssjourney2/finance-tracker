import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "../../supabase";
import s from "./Auth.module.css";
import { Link, useNavigate } from "react-router-dom";
import Loader from "../../features/components/Loader/Loader";
import CheckEmail from "./components/CheckEmail/CheckEmail";
import PasswordInput from "../../features/components/PasswordInput/PasswordInput";
import { IconMail, IconUser } from "@tabler/icons-react";
import { MIN_PASSWORD_LENGTH } from "../../constants/passwordLength";

const SignUp = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);

  const handleSignUp = async () => {
    if (loading) return;

    if (!email.trim() || !password || !name.trim())
      return toast.error("Please fill in all fields");

    if (password.length < MIN_PASSWORD_LENGTH)
      return toast.error(
        `Password must be at least ${MIN_PASSWORD_LENGTH} characters long`,
      );

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            display_name: name.trim(),
          },
          emailRedirectTo: window.location.origin,
        },
      });

      if (error?.code === "user_already_exists" || error?.code === "email_exists") {
        toast.error("An account with this email already exists");
        return;
      }

      if (error) throw error;

      // duplicate email detection before production.
      if (data.user?.identities?.length === 0) {
        toast.error("This email may already be registered. Try signing in.");
        return;
      }

      if (data.session) {
        toast.success("Signed up successfully!");
        navigate("/", { replace: true });
        return;
      }

      setIsEmailSent(true);
      setPassword("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to sign up");
    } finally {
      setLoading(false);
    }
  };

  if (isEmailSent) {
    return <CheckEmail email={email.trim()} onBack={() => setIsEmailSent(false)} />;
  }

  return (
    <div className={s.auth}>
      <div className={s.content}>
        <div className={s.header}>
          <h2 className={s.title}>Create an account</h2>
          <p className={s.description}>
            Start tracking your income, expenses and savings.
          </p>
        </div>

        <form
          className={s.form}
          onSubmit={(e) => {
            e.preventDefault();
            handleSignUp();
          }}
          noValidate
        >
          <label className={s.field}>
            Display name
            <span className={s.inputContainer}>
              <IconUser size={18} className={s.inputIcon} />
              <input
                className={s.input}
                type="text"
                placeholder="Enter your name"
                autoComplete="nickname"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
              />
            </span>
          </label>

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
            placeholder="Create a password"
            value={password}
            onChange={setPassword}
            disabled={loading}
          />

          <button type="submit" className={s.authBtn} disabled={loading}>
            Create account
            {loading && <Loader />}
          </button>
        </form>

        <div className={s.info}>
          Already have an account?
          <Link className={s.link} to="/signin">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
