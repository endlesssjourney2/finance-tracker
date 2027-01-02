import { Outlet } from "react-router-dom";
import Sidebar from "../../features/Sidebar/Sidebar";
import ErrorState from "../../features/components/ErrorState/ErrorState";
import useProfile from "../../hooks/useProfile";
import useRetry from "../../hooks/useRetry";
import s from "./MainLayout.module.css";

const MainLayout = () => {
  const { profile, isProfileLoading, refetchProfile } = useProfile();
  const { isRetry, handleRefetch } = useRetry(refetchProfile);

  return (
    <div className={s.layout}>
      <Sidebar profile={profile} isProfileLoading={isProfileLoading} />
      <div className={s.content}>
        {!profile && (!isProfileLoading || isRetry) && (
          <ErrorState
            compact
            title="Profile unavailable"
            description="Some actions are unavailable until your profile loads."
            onRefetch={handleRefetch}
            isRefetching={isRetry}
          />
        )}
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
