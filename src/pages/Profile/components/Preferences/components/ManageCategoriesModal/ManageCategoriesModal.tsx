import { Dialog } from "radix-ui";
import {
  IconCategory,
  IconCheck,
  IconChevronRight,
  IconPencil,
  IconPlus,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import s from "./ManageCategoriesModal.module.css";
import { useState, type SubmitEvent } from "react";
import type { TransactionType } from "../../../../../../types/Transactions";
import useCategories from "../../../../../../hooks/useCategories";
import { toast } from "sonner";
import ConfirmDialog from "../../../../../../features/components/ConfirmDialog/ConfirmDialog";
import Loader from "../../../../../../features/components/Loader/Loader";
import ErrorState from "../../../../../../features/components/ErrorState/ErrorState";

const ManageCategoriesModal = () => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<TransactionType>("expense");

  const [categoryName, setCategoryName] = useState("");
  const [updateName, setUpdateName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [removeId, setRemoveId] = useState<string | null>(null);

  const {
    categories,
    isCategoriesLoading,
    refetchCategories,
    addNewCategory,
    isAddNewCategoryLoading,
    removeCategory,
    isRemoveCategoryLoading,
    updateCategory,
    isUpdateCategoryLoading,
  } = useCategories(type, open);

  const isBusy =
    isAddNewCategoryLoading || isUpdateCategoryLoading || isRemoveCategoryLoading;

  const defaultCategories = categories?.filter((c) => c.user_id === null);

  const customCategories = categories?.filter((c) => c.user_id !== null);

  const cancelEdit = () => {
    setEditingId(null);
    setUpdateName("");
  };

  const resetForm = () => {
    setCategoryName("");
    setRemoveId(null);
    cancelEdit();
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (isBusy) return;

    if (nextOpen) {
      setType("expense");
    } else {
      resetForm();
    }

    setOpen(nextOpen);
  };

  const handleTypeChange = (nextType: TransactionType) => {
    if (isBusy || nextType === type) return;

    resetForm();
    setType(nextType);
  };

  const handleAddCategory = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isBusy || !categories) return;

    const name = categoryName.trim();

    if (!name) {
      toast.error("Enter a category name");
      return;
    }

    try {
      await addNewCategory({ type, name });
      setCategoryName("");
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateCategory = async () => {
    if (isBusy || !editingId || !customCategories) return;

    const name = updateName.trim();

    if (!name) {
      toast.error("Enter a category name");
      return;
    }

    if (customCategories.find((c) => c.id === editingId)?.name === name) {
      cancelEdit();
      toast.info("Nothing changed");
      return;
    }

    try {
      await updateCategory({ categoryId: editingId, name });
      cancelEdit();
    } catch (error) {
      console.error(error);
    }
  };

  const handleRemoveCategory = async () => {
    if (isBusy || !removeId) return;

    try {
      await removeCategory(removeId);
      setRemoveId(null);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger className={s.trigger}>
        <IconCategory size={22} aria-hidden />
        Manage categories
        <IconChevronRight size={18} className={s.arrow} aria-hidden />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className={s.overlay} />
        <Dialog.Content className={s.content}>
          <div className={s.header}>
            <Dialog.Title className={s.title}>Manage categories</Dialog.Title>
            <Dialog.Close className={s.iconBtn}>
              <IconX size={22} aria-hidden />
            </Dialog.Close>
          </div>

          <div className={s.typeSelect}>
            <button
              type="button"
              className={`${s.typeBtn} ${type === "income" ? s.income : ""}`}
              onClick={() => handleTypeChange("income")}
              disabled={isBusy}
            >
              Income
            </button>

            <button
              type="button"
              className={`${s.typeBtn} ${type === "expense" ? s.expense : ""}`}
              onClick={() => handleTypeChange("expense")}
              disabled={isBusy}
            >
              Expense
            </button>
          </div>

          <form className={s.form} onSubmit={handleAddCategory}>
            <input
              className={s.input}
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              placeholder="New category name"
              disabled={isBusy || !categories}
            />
            <button type="submit" className={s.addBtn} disabled={isBusy || !categories}>
              {isAddNewCategoryLoading ? (
                <Loader size={18} color="var(--color-bg)" />
              ) : (
                <IconPlus size={18} aria-hidden />
              )}
              Add
            </button>
          </form>

          <div className={s.panel} key={type}>
            {isCategoriesLoading ? (
              <div className={s.loading}>
                <Loader size={28} color="var(--color-accent)" />
              </div>
            ) : !categories ? (
              <ErrorState
                title="Categories unavailable"
                onRefetch={refetchCategories}
                isRefetching={isCategoriesLoading}
              />
            ) : (
              <div>
                <h3 className={s.panelTitle}>Your categories</h3>
                {customCategories?.length === 0 && (
                  <p className={s.empty}>No custom categories yet.</p>
                )}

                <ul className={s.customList}>
                  {customCategories?.map((c) => (
                    <li key={c.id} className={s.row}>
                      {editingId === c.id ? (
                        <>
                          <input
                            className={`${s.input} ${s.editInput}`}
                            value={updateName}
                            autoFocus
                            disabled={isBusy}
                            onChange={(e) => setUpdateName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                                e.preventDefault();
                                void handleUpdateCategory();
                              }
                            }}
                          />
                          <button
                            type="button"
                            className={`${s.iconBtn} ${s.saveBtn}`}
                            disabled={isBusy}
                            onClick={handleUpdateCategory}
                          >
                            {isUpdateCategoryLoading ? (
                              <Loader size={20} color="var(--color-accent)" />
                            ) : (
                              <IconCheck size={20} aria-hidden />
                            )}
                          </button>
                          <button
                            type="button"
                            className={s.iconBtn}
                            disabled={isBusy}
                            onClick={cancelEdit}
                          >
                            <IconX size={20} aria-hidden />
                          </button>
                        </>
                      ) : (
                        <>
                          <span className={s.name}>{c.name}</span>
                          <button
                            type="button"
                            className={s.iconBtn}
                            disabled={isBusy}
                            onClick={() => {
                              setEditingId(c.id);
                              setUpdateName(c.name);
                            }}
                          >
                            <IconPencil size={20} aria-hidden />
                          </button>
                          <ConfirmDialog
                            trigger={
                              <button
                                type="button"
                                className={`${s.iconBtn} ${s.deleteBtn}`}
                                disabled={isBusy}
                              >
                                <IconTrash size={20} aria-hidden />
                              </button>
                            }
                            open={removeId === c.id}
                            onOpenChange={(open) => {
                              setRemoveId(open ? c.id : null);
                            }}
                            title={`Remove "${c.name}"?`}
                            description="Transactions linked to this category will move to Other."
                            confirmText="Remove"
                            onConfirm={handleRemoveCategory}
                            loading={isRemoveCategoryLoading}
                          />
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <section className={s.defaults}>
              <div className={s.header}>
                <h3 className={s.panelTitle}>Default categories</h3>
                <span className={s.readOnly}>Read only</span>
              </div>
              <ul className={s.defaultList}>
                {defaultCategories?.map((c) => (
                  <li key={c.id}>{c.name}</li>
                ))}
              </ul>
            </section>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ManageCategoriesModal;
