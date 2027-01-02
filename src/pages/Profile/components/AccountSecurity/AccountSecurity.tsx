import { IconChevronRight, IconLock, IconLogout, IconMail } from "@tabler/icons-react";
import s from "./AccountSecurity.module.css";
import { useState } from "react";
import { supabase } from "../../../../supabase";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import ConfirmDialog from "../../../../features/components/ConfirmDialog/ConfirmDialog";
import ChangePasswordModal from "./components/ChangePasswordModal/ChangePasswordModal";
import ChangeEmailModal from "./components/ChangeEmailModal/ChangeEmailModal";

const AccountSecurity = () => {
  const queryClient = useQueryClient();

  const [logoutLoading, setLogoutLoading] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const handleLogout = async () => {
    if (logoutLoading) return;

    setLogoutLoading(true);
    try {
      const { error } = await supabase.auth.signOut({ scope: "local" });
      if (error) throw error;
      queryClient.clear();
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to log out");
    } finally {
      setLogoutLoading(false);
    }
  };

  return (
    <div className={s.container}>
      <h2 className={s.title}>Account security</h2>
      <div className={s.actions}>
        <ChangePasswordModal
          trigger={
            <button type="button" className={s.action}>
              <IconLock size={22} />
              Change password
              <IconChevronRight size={18} className={s.arrow} />
            </button>
          }
        />
        <ChangeEmailModal
          trigger={
            <button type="button" className={s.action}>
              <IconMail size={22} />
              Change email
              <IconChevronRight size={18} className={s.arrow} />
            </button>
          }
        />
        <ConfirmDialog
          open={logoutOpen}
          title="Logout"
          description="Are you sure you want to logout?"
          confirmText="Logout"
          onOpenChange={setLogoutOpen}
          onConfirm={handleLogout}
          trigger={
            <button type="button" className={s.action}>
              <IconLogout size={22} />
              Log out
              <IconChevronRight size={18} className={s.arrow} />
            </button>
          }
          loading={logoutLoading}
        />
      </div>
    </div>
  );
};

export default AccountSecurity;
