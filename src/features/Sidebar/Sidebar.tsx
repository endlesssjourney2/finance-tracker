import s from "./Sidebar.module.css";
import type { Profile } from "../../types/Profile";
import { Cardio } from "ldrs/react";
import "ldrs/react/Cardio.css";

import { NavLink } from "react-router-dom";
import Avatar from "../components/Avatar/Avatar";
import {
  IconArrowDownLeft,
  IconArrowUpRight,
  IconChartBar,
  IconChevronRight,
  IconLayoutDashboard,
  IconTarget,
  IconUser,
} from "@tabler/icons-react";

const links = [
  { to: "/", label: "Dashboard", icon: IconLayoutDashboard },
  { to: "/analytics", label: "Analytics", icon: IconChartBar },
  { to: "/income", label: "Income", icon: IconArrowDownLeft },
  { to: "/expense", label: "Expense", icon: IconArrowUpRight },
  { to: "/goals", label: "Savings goals", icon: IconTarget },
];

type Props = {
  profile: Profile | undefined;
  isProfileLoading: boolean;
};

const Sidebar = ({ profile, isProfileLoading }: Props) => {
  return (
    <div className={s.sidebar}>
      <h2 className={s.title}>Expense Tracker</h2>
      <nav className={s.navigation}>
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink key={link.to} to={link.to} className={s.link}>
              <Icon size={20} stroke={1.5} />
              {link.label}
            </NavLink>
          );
        })}
      </nav>

      <div className={s.bottom}>
        <NavLink to="/profile" className={s.profile} aria-busy={isProfileLoading}>
          <div className={s.avatar} aria-hidden="true">
            {isProfileLoading ? (
              <Cardio size="28" stroke="2" speed="1.2" color="var(--color-accent)" />
            ) : profile ? (
              <Avatar
                avatarPath={profile.avatar_path}
                displayName={profile.display_name}
              />
            ) : (
              <IconUser size={21} stroke={1.8} />
            )}
          </div>

          <div className={s.profileInfo}>
            <span className={s.displayName}>{profile?.display_name}</span>
            <span className={s.profileSubtitle}>View profile</span>
          </div>
          <IconChevronRight size={18} className={s.profileArrow} aria-hidden="true" />
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
