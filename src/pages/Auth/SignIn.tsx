import { useState } from "react";
import s from "./Auth.module.css";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "../../supabase";
import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (loading) return;

    if (!email.trim() || !password) return toast.error("Please fill in all fields");

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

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
  return (
    <div className={s.auth}>
      <div className={s.content}>
        <div className={s.header}>
          <h1>Sign In</h1>
        </div>
        <div className={s.form}>
          <input
            className={s.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className={s.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className={s.authBtn} onClick={handleSignIn} disabled={loading}>
          Sign in
          {loading && <Ring size="14" stroke="2" bgOpacity="0" speed="2" color="black" />}
        </button>
        <span className={s.info}>
          Don't have an account?
          <Link className={s.link} to={"/signup"}>
            Sign up
          </Link>
        </span>
      </div>
    </div>
  );
};

export default SignIn;
