import { IconUserMinus } from "@tabler/icons-react";
import s from "./DangerZone.module.css";
import DeleteAccountModal from "./components/DeleteAccountModal/DeleteAccountModal";

const DangerZone = () => {
  return (
    <div className={s.container}>
      <h2 className={s.title}>Danger zone</h2>
      <div className={s.action}>
        <span className={s.left}>
          <IconUserMinus size={22} />
          Permanently delete your account
        </span>
        <DeleteAccountModal
          trigger={
            <button type="button" className={s.deleteBtn}>
              Delete account
            </button>
          }
        />
      </div>
    </div>
  );
};

export default DangerZone;
