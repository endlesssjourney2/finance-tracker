import type { FC } from "react";
import type { Categories } from "../../../types/Categories";

type Props = {
  categories: Categories;
  value: string;
  onChange: (categoryId: string) => void;
  loading: boolean;
  onRetry: () => void;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
};

const CategoriesSelect: FC<Props> = ({
  categories,
  value,
  onChange,
  loading,
  onRetry,
  disabled = false,
  className,
  placeholder = "Select a category",
}) => {
  if (!categories && !loading)
    return (
      <button type="button" className={className} onClick={onRetry} disabled={disabled}>
        Retry loading categories
      </button>
    );

  const statusText = loading ? "Loading categories" : "No categories";

  const customCategories = categories?.filter((c) => c.user_id !== null);

  const defaultCategories = categories?.filter((c) => c.user_id === null);

  return (
    <select
      className={className}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled || loading}
    >
      <option value="" disabled>
        {categories?.length ? placeholder : statusText}
      </option>

      {customCategories?.length > 0 && (
        <optgroup label="Your categories">
          {customCategories?.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </optgroup>
      )}

      {defaultCategories?.length > 0 && (
        <optgroup label="Default categories">
          {defaultCategories?.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </optgroup>
      )}
    </select>
  );
};

export default CategoriesSelect;
