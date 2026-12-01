import { Outlet } from "react-router-dom";
import Sidebar from "../../features/Sidebar/Sidebar";
import s from "./MainLayout.module.css";

const MainLayout = () => {
  return (
    <div className={s.layout}>
      <Sidebar />
      <div className={s.content}>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
