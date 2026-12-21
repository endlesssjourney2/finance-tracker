import { useId, useState, type FC } from "react";
import s from "./PasswordInput.module.css";
import { IconEye, IconEyeOff, IconLock } from "@tabler/icons-react";

type Props = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  autoComplete?: "new-password" | "current-password";
};

const PasswordInput: FC<Props> = ({
  label,
  placeholder = "Enter password",
  value,
  onChange,
  disabled = false,
  autoComplete = "new-password",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const id = useId();

  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      <div className={s.inputContainer}>
        <IconLock size={18} className={s.inputIcon} />
        <input
          id={id}
          className={s.input}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
        />

        <button
          type="button"
          className={s.eyeBtn}
          onClick={() => setShowPassword((prev) => !prev)}
          disabled={disabled}
        >
          {showPassword ? <IconEyeOff size={19} /> : <IconEye size={19} />}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;
