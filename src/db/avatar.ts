import { supabase } from "../supabase";

const extensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export const uploadAvatar = async (userId: string, file: File) => {
  const extension = extensions[file.type];

  if (!extension) {
    throw new Error("Unsupported image format");
  }

  const path = `${userId}/${crypto.randomUUID()}.${extension}`;

  const { data, error } = await supabase.storage.from("avatars").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });

  if (error) throw error;

  return data.path;
};

export const getAvatarUrl = (path: string) => {
  const { data } = supabase.storage.from("avatars").getPublicUrl(path);

  return data.publicUrl;
};

export const deleteAvatar = async (path: string) => {
  const { error } = await supabase.storage.from("avatars").remove([path]);

  if (error) throw error;
};
