import { Outlet } from "react-router-dom";
import s from "./AuthLayout.module.css";

const AuthLayout = () => {
  return (
    <div className={s.layout}>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
