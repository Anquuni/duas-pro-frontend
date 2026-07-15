import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

interface Room {
  code: string;
  name: string;
  dua_slug: string;
  dua_title: Record<string, string>;
}

export const load: PageServerLoad = async ({ params, locals }) => {
  const code = params.code?.toUpperCase();
  if (!code) error(404, "Room not found");

  // Public, RLS-safe lookup by code (returns only public columns). See migration
  // 20260715120000_live_reading_rooms_public_landing.sql in the shia-duas-api repo.
  const { data, error: rpcError } = await locals.supabase.rpc("get_live_reading_room", {
    p_code: code,
  });

  if (rpcError) {
    console.error("Failed to load live-reading room:", rpcError.message);
    error(404, "Room not found");
  }

  const room = (Array.isArray(data) ? data[0] : data) as Room | undefined;
  if (!room) error(404, "Room not found");

  return { room, code };
};
