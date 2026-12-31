import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../context/AuthContext";
import {
  changeDefaultCurrency,
  changeDisplayName,
  getProfile,
  updateAvatarPath,
} from "../db/profile";
import type { Profile } from "../types/Profile";
import { toast } from "sonner";
import { deleteAvatar, uploadAvatar } from "../db/avatar";
import type { Currency } from "../types/Currency";

const useProfile = () => {
  const { user } = useAuth();

  const queryClient = useQueryClient();

  const {
    data: profile,
    isLoading: isProfileLoading,
    refetch: refetchProfile,
  } = useQuery<Profile>({
    queryKey: ["profile", user?.id],
    queryFn: () => {
      if (!user) throw new Error("User not authenticated");
      return getProfile(user.id);
    },
    staleTime: 1000 * 5 * 60,
    enabled: !!user,
  });

  const updateDisplayName = useMutation({
    mutationFn: (display_name: string) => {
      if (!user) throw new Error("User not authenticated");
      return changeDisplayName(user.id, display_name);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["profile", user?.id],
      });
      toast.success("Display name updated successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const updateDefaultCurrency = useMutation({
    mutationFn: (default_currency: Currency) => {
      if (!user) throw new Error("User not authenticated");
      return changeDefaultCurrency(user.id, default_currency);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["profile", user?.id],
      });
      toast.success("Currency changed successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const changeAvatar = useMutation({
    mutationFn: async (file: File) => {
      if (!user) throw new Error("User not authenticated");
      if (!profile) throw new Error("Profile unavailable");

      const oldPath = profile.avatar_path;

      const newPath = await uploadAvatar(user.id, file);

      await updateAvatarPath(user.id, newPath);

      if (oldPath) {
        await deleteAvatar(oldPath);
      }
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["profile", user?.id],
      });
      toast.success("Avatar updated successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const removeAvatar = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("User not authenticated");
      if (!profile) throw new Error("Profile unavailable");

      const path = profile.avatar_path;
      if (!path) throw new Error("Avatar not found");

      await updateAvatarPath(user.id, null);
      await deleteAvatar(path);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["profile", user?.id],
      });
      toast.success("Avatar removed successfully");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return {
    profile,
    isProfileLoading,
    refetchProfile,
    updateDisplayName: updateDisplayName.mutateAsync,
    isUpdateDisplayNameLoading: updateDisplayName.isPending,
    updateDefaultCurrency: updateDefaultCurrency.mutateAsync,
    isUpdateDefaultCurrencyLoading: updateDefaultCurrency.isPending,
    changeAvatar: changeAvatar.mutateAsync,
    isChangeAvatarLoading: changeAvatar.isPending,
    removeAvatar: removeAvatar.mutateAsync,
    isRemoveAvatarLoading: removeAvatar.isPending,
  };
};

export default useProfile;
