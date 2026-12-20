import { toast } from "sonner";
import { supabase } from "../../supabase";
import s from "./Sidebar.module.css";
import useProfile from "../../hooks/useProfile";
import { Cardio } from "ldrs/react";
import "ldrs/react/Cardio.css";
import { useQueryClient } from "@tanstack/react-query";
import ConfirmDialog from "../components/ConfirmDialog/ConfirmDialog";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import Avatar from "../components/Avatar/Avatar";

const Sidebar = () => {
  const { profile, isProfileLoading } = useProfile();
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const queryClient = useQueryClient();

  const handleLogout = async () => {
    if (logoutLoading) return;

    setLogoutLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      //clear every query with success logout
      queryClient.clear();
      toast.success("Logged out successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to log out");
    } finally {
      setLogoutLoading(false);
    }
  };

  return (
    <div className={s.sidebar}>
      <h2 className={s.title}>Expense Tracker</h2>
      <nav className={s.navigation}>
        <NavLink className={s.link} to={"/"}>
          Dashboard
        </NavLink>
        <NavLink className={s.link} to={"/analytics"}>
          Analytics
        </NavLink>
        <NavLink className={s.link} to={"/income"}>
          Income
        </NavLink>
        <NavLink className={s.link} to={"/expense"}>
          Expense
        </NavLink>
        <NavLink className={s.link} to={"/goals"}>
          Savings goals
        </NavLink>
      </nav>

      <div className={s.bottom}>
        {isProfileLoading ? (
          <div className={s.loading}>
            <Cardio size="50" stroke="2" speed="1.2" color="var(--color-text-primary)" />
          </div>
        ) : profile ? (
          <NavLink to={"/profile"} className={s.profile}>
            <Avatar avatarPath={profile.avatar_path} displayName={profile.display_name} />
            <div className={s.displayName}>{profile.display_name}</div>
          </NavLink>
        ) : (
          <div className={s.profileError}>Failed to load profile</div>
        )}
        <ConfirmDialog
          open={logoutDialogOpen}
          title="Logout"
          description="Are you sure you want to logout?"
          confirmText="Logout"
          onOpenChange={setLogoutDialogOpen}
          onConfirm={handleLogout}
          trigger={<button className={s.logoutBtn}>Logout</button>}
          loading={logoutLoading}
        />
      </div>
    </div>
  );
};

export default Sidebar;
