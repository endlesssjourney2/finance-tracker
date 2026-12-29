import { IconCoins } from "@tabler/icons-react";
import s from "./Preferences.module.css";
import type { Currency } from "../../../../types/Currency";
import { useState, type FC } from "react";
import CurrencySelect from "../../../../features/components/CurrencySelect/CurrencySelect";
import ManageCategoriesModal from "./components/ManageCategoriesModal/ManageCategoriesModal";

type Props = {
  defaultCurrency: Currency;
  changeCurrency: (currency: Currency) => Promise<void>;
  loading: boolean;
};

const Preferences: FC<Props> = ({ changeCurrency, loading, defaultCurrency }) => {
  const [pendingCurrency, setPendingCurrency] = useState<Currency | null>(null);

  const currency = pendingCurrency ?? defaultCurrency;

  const handleChangeCurrency = async (newCurrency: Currency) => {
    if (loading || newCurrency === currency) return;

    setPendingCurrency(newCurrency);

    try {
      await changeCurrency(newCurrency);
    } catch (error) {
      console.error(error);
    } finally {
      setPendingCurrency(null);
    }
  };

  return (
    <div className={s.container}>
      <h2 className={s.title}>Preferences</h2>
      <div className={s.actions}>
        <div className={s.action}>
          <label className={s.left} htmlFor="default-currency">
            <IconCoins size={22} />
            <span>Default currency</span>
          </label>
          <CurrencySelect
            value={currency}
            onChange={handleChangeCurrency}
            className={s.select}
            id="default-currency"
            disabled={loading}
          />
        </div>
        <ManageCategoriesModal />
      </div>
    </div>
  );
};

export default Preferences;
