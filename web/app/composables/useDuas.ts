import type { RecitationTime } from "~/utils/today";

export interface DuaSummary {
  slug: string;
  type: string;
  narrator: string | null;
  times: RecitationTime[];
  /** Language code → title; `translit` is the name people search for ("Dua Kumayl") */
  title: Record<string, string>;
  /** Reading the Arabic text, about 100 words a minute */
  minutes: number | null;
  hasAudio: boolean;
}

interface DuaRow {
  slug: string;
  type: string;
  narrator: string | null;
  recommended_recitation_times: RecitationTime[] | null;
  dua_infos: { language_code: string; title: string; word_count: number | null }[];
  dua_recitations: { uuid: string }[];
}

/** Direct access to the public Supabase API, the same on the server, in the browser and in the app. */
export function useDuas() {
  const { supabaseUrl, supabaseAnonKey } = useRuntimeConfig().public;
  const { locale } = useI18n();

  async function list(query: Record<string, string | number>): Promise<DuaSummary[]> {
    const rows = await $fetch<DuaRow[]>(`${supabaseUrl}/rest/v1/duas`, {
      headers: { apikey: supabaseAnonKey },
      query: {
        select:
          "slug,type,narrator,recommended_recitation_times,dua_infos(language_code,title,word_count),dua_recitations(uuid)",
        "dua_infos.language_code": `in.(ar,translit,${locale.value})`,
        ...query,
      },
    });
    return rows.map((row) => {
      const words = row.dua_infos.find((i) => i.language_code === "ar")?.word_count;
      return {
        slug: row.slug,
        type: row.type,
        narrator: row.narrator,
        times: row.recommended_recitation_times ?? [],
        title: Object.fromEntries(row.dua_infos.map((i) => [i.language_code, i.title])),
        minutes: words ? Math.ceil(words / 100) : null,
        hasAudio: row.dua_recitations.length > 0,
      };
    });
  }

  return { list };
}

/** Same addresses as on the old site */
export const duaPath = (dua: Pick<DuaSummary, "slug" | "type">) =>
  `/${dua.type === "ziyarat" ? "ziyarat" : "duas"}/${dua.slug}`;
