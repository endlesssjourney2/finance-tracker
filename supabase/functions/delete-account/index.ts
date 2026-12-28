import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const fail = (status: number, error: string) => Response.json({ error }, { status });

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    if (req.method !== "POST") return fail(405, "Method not allowed");

    const body = await req.json().catch(() => null);
    if (body?.confirmation !== "DELETE") return fail(400, "Confirmation required");

    const { data, error: authError } = await ctx.supabase.auth.getUser();
    const userId = data.user?.id;
    if (authError || !userId || userId !== ctx.userClaims?.id)
      return fail(401, "Unauthorized");

    const avatars = ctx.supabaseAdmin.storage.from("avatars");

    while (true) {
      const { data: files, error } = await avatars.list(userId, { limit: 100 });
      if (error) return fail(500, "Could not list avatars");
      if (!files.length) break;
      if (
        files.some(
          (file) =>
            !file.id || /[/\\]/.test(file.name) || [".", ".."].includes(file.name),
        )
      ) {
        return fail(409, "Unexpected avatar path");
      }

      const paths = files.map((file) => `${userId}/${file.name}`);
      const result = await avatars.remove(paths);
      if (result.error || result.data.length !== paths.length) {
        return fail(500, "Could not remove avatars");
      }
    }

    const { error } = await ctx.supabaseAdmin.auth.admin.deleteUser(userId);
    if (error) return fail(500, "Could not delete account");

    return Response.json({ deleted: true });
  }),
};
