import { toast } from "sonner";
import { supabase } from "../../supabase";
import s from "./Sidebar.module.css";
import useProfile from "../../hooks/useProfile";
import Profile from "./components/Profile/Profile";
import { Cardio } from "ldrs/react";
import "ldrs/react/Cardio.css";
import { useQueryClient } from "@tanstack/react-query";

const Sidebar = () => {
  const { profile, isProfileLoading } = useProfile();

  const queryClient = useQueryClient();

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      //clear every query with success logout
      queryClient.clear();
      toast.success("Logged out successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to log out");
    }
  };

  return (
    <div className={s.sidebar}>
      <h2 className={s.title}>Sidebar</h2>
      <nav className={s.navigation}>
        <div>link 1</div>
        <div>link 2</div>
        <div>link 3</div>
        <div>link 4</div>
        <div>link 5</div>
      </nav>

      <div className={s.bottom}>
        {isProfileLoading ? (
          <div className={s.loading}>
            <Cardio size="50" stroke="2" speed="1.2" color="var(--color-text-primary)" />
          </div>
        ) : profile ? (
          <Profile profile={profile} />
        ) : (
          <div className={s.profileError}>Failed to load profile</div>
        )}
        <button className={s.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
