import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "../../supabase";
import s from "./Auth.module.css";
import { Link, useNavigate } from "react-router-dom";
import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";

const SignUp = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (loading) return;

    if (!email.trim() || !password || !name.trim())
      return toast.error("Please fill in all fields");

    if (password.length < 6)
      return toast.error("Password must be at least 6 characters long");

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            display_name: name.trim(),
          },
        },
      });
      if (error) throw error;

      if (data.user) {
        toast.success("Signed up successfully!");
        navigate("/", { replace: true });
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to sign up");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={s.auth}>
      <div className={s.content}>
        <div className={s.header}>
          <h1>Sign Up</h1>
        </div>
        <div className={s.form}>
          <input
            className={s.input}
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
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
        <button className={s.authBtn} onClick={handleSignUp} disabled={loading}>
          Sign up
          {loading && <Ring size="14" stroke="2" bgOpacity="0" speed="2" color="black" />}
        </button>
        <span className={s.info}>
          Already have an account?
          <Link className={s.link} to={"/signin"}>
            Sign in
          </Link>
        </span>
      </div>
    </div>
  );
};

export default SignUp;
