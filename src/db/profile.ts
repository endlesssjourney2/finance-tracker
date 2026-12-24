import { supabase } from "../supabase";
import type { Currency } from "../types/Currency";
import type { Profile } from "../types/Profile";

export const getProfile = async (userId: string): Promise<Profile> => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) throw error;

  return data;
};

export const changeDisplayName = async (profileId: string, display_name: string) => {
  const { error } = await supabase
    .from("profiles")
    .update({ display_name })
    .eq("id", profileId);

  if (error) throw error;
};

export const changeDefaultCurrency = async (
  profileId: string,
  default_currency: Currency,
) => {
  const { error } = await supabase
    .from("profiles")
    .update({ default_currency })
    .eq("id", profileId);

  if (error) throw error;
};

export const updateAvatarPath = async (profileId: string, avatarPath: string | null) => {
  const { error } = await supabase
    .from("profiles")
    .update({ avatar_path: avatarPath })
    .eq("id", profileId)
    .select("id")
    .single();

  if (error) throw error;
};
