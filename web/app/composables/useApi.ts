/** The public Supabase API without signing in, the same on the server, in the browser and in the app. */
export function useApi() {
  const { supabaseUrl, supabaseAnonKey } = useRuntimeConfig().public;
  const headers = { apikey: supabaseAnonKey };
  return {
    get: <T>(table: string, query: Record<string, string | number>) =>
      $fetch<T>(`${supabaseUrl}/rest/v1/${table}`, { headers, query }),
    /** Calls a database function */
    rpc: <T = void>(name: string, body: Record<string, unknown>) =>
      $fetch<T>(`${supabaseUrl}/rest/v1/rpc/${name}`, { method: "POST", headers, body }),
  };
}
