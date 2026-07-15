/**
 * A live-reading "room": a fixed, reusable join code owned by a mosque/community.
 * The room can be pointed at a different dua over time (dua_slug / dua_title) while
 * the code stays the same, so the printed poster/flyer keeps working.
 */
export interface PlannedSession {
  id: string;
  user_id: string;
  code: string;
  name: string;
  dua_slug: string;
  dua_title: Record<string, string>;
  created_at: string;
}

/** A room as it appears on a dua page for reassignment (minimal projection). */
export interface RoomOption {
  id: string;
  code: string;
  name: string;
  dua_slug: string;
}
