import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Signing in with a code by mail. Only in the browser: pages are the same for everyone on the server.
 * The session is in the same cookies (sb-…) as on the old site, so nobody has to sign in again.
 */
let client: Promise<SupabaseClient> | undefined;

/** Loaded on demand: readers without an account never download it */
export function useSupabase(): Promise<SupabaseClient> {
  const { supabaseUrl, supabaseAnonKey } = useRuntimeConfig().public;
  return (client ??= import("@supabase/ssr").then(
    ({ createBrowserClient }) => createBrowserClient(supabaseUrl, supabaseAnonKey) as unknown as SupabaseClient,
  ));
}

export interface User {
  id: string;
  email: string;
}

export function useAuth() {
  const user = useState<User | null>("auth-user", () => null);
  const ready = useState("auth-ready", () => false);
  /** Languages this account may edit; "*" = everything */
  const languages = useState<string[]>("auth-languages", () => []);
  const app = useNuxtApp();
  const open = () => app.runWithContext(useSupabase) as Promise<SupabaseClient>;

  async function setUser(found: { id: string; email?: string } | null | undefined) {
    if (found && found.id === user.value?.id) return;
    user.value = found ? { id: found.id, email: found.email ?? "" } : null;
    languages.value = [];
    if (found) await loadLanguages();
  }
  async function loadLanguages() {
    const { data } = await (
      await open()
    )
      .from("translation_editors")
      .select("language_code")
      .eq("user_id", user.value!.id);
    languages.value = (data ?? []).map((r) => r.language_code as string);
  }

  async function load() {
    if (ready.value) return;
    const { data } = await (await open()).auth.getSession();
    await setUser(data.session?.user);
    ready.value = true;
  }

  /** Sends the code. Returns the key of an error text, or null. */
  async function sendCode(email: string): Promise<string | null> {
    const { error } = await (await open()).auth.signInWithOtp({ email, options: { emailRedirectTo: location.href } });
    if (!error) return null;
    return error.status === 429 ? "auth.tooMany" : "auth.sendFailed";
  }
  async function verify(email: string, token: string): Promise<boolean> {
    const { data, error } = await (await open()).auth.verifyOtp({ email, token, type: "email" });
    if (error) return false;
    await setUser(data.user);
    ready.value = true;
    return true;
  }
  async function verifyLink(token_hash: string): Promise<boolean> {
    const { data, error } = await (await open()).auth.verifyOtp({ token_hash, type: "email" });
    if (error) return false;
    await setUser(data.user);
    ready.value = true;
    return true;
  }
  async function signOut() {
    await (await open()).auth.signOut({ scope: "local" });
    await setUser(null);
  }
  /** Calls a database function as the signed-in user; throws on errors */
  async function rpc<T = void>(name: string, args: Record<string, unknown> = {}): Promise<T> {
    const { data, error } = await (await open()).rpc(name, args);
    if (error) throw error;
    return data as T;
  }

  const isEditor = computed(() => languages.value.length > 0);
  const isFullEditor = computed(() => languages.value.includes("*"));
  return {
    user,
    ready,
    languages,
    isEditor,
    isFullEditor,
    supabase: open,
    load,
    loadLanguages,
    sendCode,
    verify,
    verifyLink,
    signOut,
    rpc,
  };
}
