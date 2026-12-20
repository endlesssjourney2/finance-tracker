import { useState, type FC } from "react";
import s from "./DisplayName.module.css";
import Loader from "../../../../../../features/components/Loader/Loader";
import { IconCheck, IconEdit, IconX } from "@tabler/icons-react";
import { toast } from "sonner";

type Props = {
  loading: boolean;
  updateDisplayName: (displayName: string) => Promise<void>;
  displayName: string;
};

const DisplayName: FC<Props> = ({ loading, updateDisplayName, displayName }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [name, setName] = useState("");

  const handleUpdateDisplayName = async () => {
    if (loading) return;

    const clearName = name.trim();

    if (!clearName) {
      toast.error("Enter a display name");
      return;
    }

    if (clearName === displayName) {
      setIsEdit(false);
      toast.info("Nothing changed");
      return;
    }

    try {
      await updateDisplayName(clearName);
      setIsEdit(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = () => {
    setName(displayName);
    setIsEdit(true);
  };

  return (
    <div className={s.nameContainer}>
      {isEdit ? (
        <>
          <input
            className={s.nameInput}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") handleUpdateDisplayName();
              if (e.key === "Escape") setIsEdit(false);
            }}
          />
          <button
            type="button"
            className={s.saveBtn}
            onClick={handleUpdateDisplayName}
            disabled={loading}
          >
            {loading ? <Loader color="var(--color-accent)" /> : <IconCheck size={20} />}
          </button>
          <button
            type="button"
            className={s.cancelBtn}
            onClick={() => setIsEdit(false)}
            disabled={loading}
          >
            <IconX size={20} />
          </button>
        </>
      ) : (
        <>
          <h2 className={s.name}>{displayName}</h2>
          <button
            type="button"
            disabled={loading}
            onClick={handleEdit}
            className={s.editBtn}
          >
            <IconEdit size={20} />
          </button>
        </>
      )}
    </div>
  );
};

export default DisplayName;
