import { useAuth } from "../../context/AuthContext";
import useProfile from "../../hooks/useProfile";
import useTransactions from "../../hooks/useTransactions";
import AccountSecurity from "./components/AccountSecurity/AccountSecurity";
import DangerZone from "./components/DangerZone/DangerZone";
import Data from "./components/Data/Data";
import Preferences from "./components/Preferences/Preferences";
import ProfileHeader from "./components/ProfileHeader/ProfileHeader";
import ProfileSkeleton from "./components/Skeletons/ProfileSkeleton";
import s from "./Profile.module.css";
import ErrorState from "../../features/components/ErrorState/ErrorState";
import useRetry from "../../hooks/useRetry";

const Profile = () => {
  const { user } = useAuth();

  const {
    transactions,
    isTransactionsLoading,
    refetchTransactions,
    removeAllTransactions,
    isRemoveAllTransactionsLoading,
    importTransactionsJSON,
    isImportTransactionsJSONLoading,
  } = useTransactions();

  const {
    profile,
    isProfileLoading,
    refetchProfile,
    updateDisplayName,
    isUpdateDisplayNameLoading,
    changeAvatar,
    isChangeAvatarLoading,
    removeAvatar,
    isRemoveAvatarLoading,
    updateDefaultCurrency,
    isUpdateDefaultCurrencyLoading,
  } = useProfile();

  const { isRetry, handleRefetch } = useRetry(() =>
    Promise.all([!profile && refetchProfile(), !transactions && refetchTransactions()]),
  );

  if (!user) return null;

  if ((isProfileLoading || isTransactionsLoading) && !isRetry) return <ProfileSkeleton />;

  if (!profile || !transactions)
    return (
      <ErrorState
        title="Profile unavailable"
        onRefetch={handleRefetch}
        isRefetching={isRetry}
      />
    );

  return (
    <div className={s.profile}>
      <h2 className={s.title}>Profile</h2>
      <ProfileHeader
        profile={profile}
        user={user}
        updateDisplayName={updateDisplayName}
        updateDisplayNameLoading={isUpdateDisplayNameLoading}
        changeAvatar={changeAvatar}
        changeAvatarLoading={isChangeAvatarLoading}
        removeAvatar={removeAvatar}
        removeAvatarLoading={isRemoveAvatarLoading}
      />
      <AccountSecurity />
      <Preferences
        defaultCurrency={profile.default_currency}
        changeCurrency={updateDefaultCurrency}
        loading={isUpdateDefaultCurrencyLoading}
      />
      <Data
        transactions={transactions}
        removeAllTransactions={removeAllTransactions}
        loading={isRemoveAllTransactionsLoading || isTransactionsLoading}
        importTransactionsJSON={importTransactionsJSON}
        importTransactionsJSONLoading={isImportTransactionsJSONLoading}
      />
      <DangerZone />
    </div>
  );
};

export default Profile;
