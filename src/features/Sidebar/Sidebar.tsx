import { toast } from "sonner";
import { supabase } from "../../supabase";
import s from "./Sidebar.module.css";

const Sidebar = () => {
  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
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
      <button className={s.logoutBtn} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
