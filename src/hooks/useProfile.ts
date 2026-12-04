import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../context/AuthContext";
import { getProfile } from "../db/profile";
import type { Profile } from "../types/Profile";

const useProfile = () => {
  const { user } = useAuth();

  const { data: profile, isLoading: isProfileLoading } = useQuery<Profile>({
    queryKey: ["profile", user?.id],
    queryFn: () => {
      if (!user) throw new Error("User not authenticated");
      return getProfile(user.id);
    },
    staleTime: 1000 * 5 * 60,
    enabled: !!user,
  });

  return { profile, isProfileLoading };
};

export default useProfile;
