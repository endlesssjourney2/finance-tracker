import { useAuth } from "../../context/AuthContext";
import useProfile from "../../hooks/useProfile";
import useTransactions from "../../hooks/useTransactions";
import AccountSecurity from "./components/AccountSecurity/AccountSecurity";
import DangerZone from "./components/DangerZone/DangerZone";
import Data from "./components/Data/Data";
import Preferences from "./components/Preferences/Preferences";
import ProfileHeader from "./components/ProfileHeader/ProfileHeader";
import DataSkeleton from "./components/Skeletons/DataSkeleton";
import s from "./Profile.module.css";
import ErrorState from "../../features/components/ErrorState/ErrorState";
import useRetry from "../../hooks/useRetry";
import ProfileHeaderSkeleton from "./components/Skeletons/ProfileHeaderSkeleton";
import PreferencesSkeleton from "./components/Skeletons/PreferencesSkeleton";
import AccountSecuritySkeleton from "./components/Skeletons/AccountSecuritySkeleton";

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
    updateDisplayName,
    isUpdateDisplayNameLoading,
    changeAvatar,
    isChangeAvatarLoading,
    removeAvatar,
    isRemoveAvatarLoading,
    updateDefaultCurrency,
    isUpdateDefaultCurrencyLoading,
  } = useProfile();

  const { isRetry, handleRefetch } = useRetry(refetchTransactions);

  if (!user) return null;

  const showDataSkeleton = isTransactionsLoading && !isRetry;

  const showDataError = !transactions && !showDataSkeleton;

  return (
    <div className={s.profile}>
      <h2 className={s.title}>Profile</h2>

      {isProfileLoading && (
        <>
          <ProfileHeaderSkeleton />
          <AccountSecuritySkeleton />
          <PreferencesSkeleton />
        </>
      )}

      {profile && (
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
      )}

      {!isProfileLoading && <AccountSecurity />}

      {profile && (
        <Preferences
          defaultCurrency={profile.default_currency}
          changeCurrency={updateDefaultCurrency}
          loading={isUpdateDefaultCurrencyLoading}
        />
      )}

      {showDataSkeleton && <DataSkeleton />}

      {transactions && (
        <Data
          transactions={transactions}
          removeAllTransactions={removeAllTransactions}
          loading={isRemoveAllTransactionsLoading}
          importTransactionsJSON={importTransactionsJSON}
          importTransactionsJSONLoading={isImportTransactionsJSONLoading}
        />
      )}

      {showDataError && (
        <ErrorState
          compact
          title="Transactions unavailable"
          onRefetch={handleRefetch}
          isRefetching={isRetry}
        />
      )}
      <DangerZone />
    </div>
  );
};

export default Profile;
