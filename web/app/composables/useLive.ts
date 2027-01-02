import type { RealtimeChannel } from "@supabase/supabase-js";

/**
 * Live reading: the host's verse appears on every phone in the room. The connection belongs to the whole
 * site, not to a page, so it survives changing the dua. The host sends through the database, which checks
 * the owner; everyone listens on the private channel "room:CODE". See shia-duas-api, …_live_rooms.sql.
 */
export interface Room {
  code: string;
  name: string;
  dua_slug: string | null;
  dua_title: Record<string, string>;
  current_verse: number;
  is_live: boolean;
  program: string[];
}

interface LiveState {
  role: "host" | "guest" | null;
  code: string;
  name: string;
  program: string[];
  /** Where the host is */
  slug: string;
  verse: number;
  live: boolean;
  listeners: number;
  connected: boolean;
  /** Guests can look around and come back */
  following: boolean;
}
const OFF: LiveState = {
  role: null,
  code: "",
  name: "",
  program: [],
  slug: "",
  verse: 0,
  live: false,
  listeners: 0,
  connected: true,
  following: true,
};

let channel: RealtimeChannel | undefined;
let heartbeat: ReturnType<typeof setInterval> | undefined;
let pending: ReturnType<typeof setTimeout> | undefined;
let sentAt = 0;

export function useLive() {
  const live = useState<LiveState>("live", () => ({ ...OFF }));
  const { state: reader, go } = useReader();
  const { rpc: callPublic } = useApi();
  const { rpc, supabase } = useAuth();
  const localePath = useLocalePath();
  const set = (change: Partial<LiveState>) => (live.value = { ...live.value, ...change });

  const room = async (code: string) => (await callPublic<Room[]>("get_live_reading_room", { p_code: code }))[0] ?? null;

  async function connect(onState: (slug: string, verse: number) => void, onEnd: () => void, onReady: () => void) {
    const client = await supabase();
    await client.realtime.setAuth();
    if (channel) await client.removeChannel(channel);
    const { role, code } = live.value;
    // Not randomUUID(): browsers only have it on https, and we test over http in the local network
    const key = Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => n.toString(16)).join("");
    const opened = client.channel(`room:${code}`, { config: { private: true, presence: { key } } });
    channel = opened;
    opened
      .on("broadcast", { event: "state" }, ({ payload }) => onState(String(payload.dua_slug), Number(payload.verse)))
      .on("broadcast", { event: "ended" }, onEnd)
      .on("presence", { event: "sync" }, () => set({ listeners: Object.keys(opened.presenceState()).length }))
      .subscribe((status) => {
        if (channel !== opened) return;
        set({ connected: status === "SUBSCRIBED" });
        if (status !== "SUBSCRIBED") return;
        if (role === "guest") void opened.track({});
        onReady();
      });
  }

  /* Guest */

  function follow() {
    const { slug, verse } = live.value;
    set({ following: true });
    if (!slug) return;
    if (reader.value.slug === slug) {
      if (reader.value.count) go(verse, "live");
      else reader.value = { ...reader.value, verse, by: "live" }; // Dua still loading
      if (useRouter().currentRoute.value.path.endsWith(`/${slug}`)) return;
    } else reader.value = { slug, count: 0, verse, by: "live" };
    void navigateTo(localePath(`/duas/${slug}`));
  }
  function receive(slug: string, verse: number) {
    set({ slug, verse, live: true });
    if (live.value.following) follow();
  }
  /** What was missed: arriving late, phone was locked, connection was gone */
  async function catchUp() {
    if (live.value.role !== "guest") return;
    const r = await room(live.value.code).catch(() => null);
    if (!r || live.value.role !== "guest") return;
    set({ name: r.name, program: r.program });
    if (r.is_live && r.dua_slug) {
      if (!live.value.live || r.dua_slug !== live.value.slug || r.current_verse !== live.value.verse)
        receive(r.dua_slug, r.current_verse);
    } else set({ live: false });
  }
  async function join(r: Room) {
    await stop();
    live.value = { ...OFF, role: "guest", code: r.code, name: r.name, program: r.program };
    heartbeat = setInterval(catchUp, 45_000);
    await connect(receive, () => set({ live: false }), catchUp);
  }

  /* Host */

  async function send() {
    clearTimeout(pending);
    pending = undefined;
    const { role, code } = live.value;
    const { slug, verse } = reader.value;
    if (role !== "host" || !slug) return;
    sentAt = Date.now();
    try {
      await rpc("set_live_state", { p_code: code, p_dua_slug: slug, p_verse: verse });
      if (live.value.role === "host") set({ live: true, connected: true, slug, verse });
    } catch {
      set({ connected: false });
      pending ??= setTimeout(send, 3000);
    }
  }
  /** At most three times a second, the last one always */
  function publish() {
    if (live.value.role !== "host" || pending) return;
    pending = setTimeout(send, Math.max(0, 330 - (Date.now() - sentAt)));
  }
  async function host(r: Pick<Room, "code" | "name" | "program">, slug: string) {
    await stop();
    live.value = { ...OFF, role: "host", code: r.code, name: r.name, program: r.program };
    heartbeat = setInterval(send, 30_000);
    await navigateTo(localePath(`/duas/${slug}`));
    publish();
    await connect(
      () => {},
      () => {},
      () => {},
    );
  }

  /** Leaves the room; the host ends the reading for everyone */
  async function stop() {
    const { role, code } = live.value;
    clearInterval(heartbeat);
    clearTimeout(pending);
    pending = undefined;
    live.value = { ...OFF };
    if (!role) return;
    if (role === "host") await rpc("end_live", { p_code: code }).catch(() => {});
    if (channel) await (await supabase()).removeChannel(channel);
    channel = undefined;
  }

  /** Once, in the layout: ties verse and page to the room */
  function sync() {
    const route = useRoute();
    watch(reader, ({ by }) => {
      if (live.value.role === "host") publish();
      else if (live.value.role === "guest" && by !== "live") set({ following: false });
    });
    watch(
      () => route.path,
      (path) => {
        const { role, following, slug } = live.value;
        if (role === "guest" && following && slug && !path.endsWith(`/${slug}`)) set({ following: false });
      },
    );
    const visible = () => {
      if (document.visibilityState !== "visible") return;
      if (live.value.role === "guest") void catchUp();
      else if (live.value.role === "host") void send();
    };
    onMounted(() => document.addEventListener("visibilitychange", visible));
    onBeforeUnmount(() => document.removeEventListener("visibilitychange", visible));
  }

  return { live, room, join, follow, host, stop, sync };
}
