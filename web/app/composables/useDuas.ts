import type { RecitationTime } from "~/utils/today";

export interface DuaSummary {
  slug: string;
  type: string;
  narrator: string | null;
  book: string | null;
  times: RecitationTime[];
  /** Language code → title; `translit` is the name people search for ("Dua Kumayl") */
  title: Record<string, string>;
  /** Reading the Arabic text, about 100 words a minute */
  minutes: number | null;
  reciters: string[];
}

export interface Recitation {
  uuid: string;
  reciter: string;
  /** 128 kbit/s */
  url: string;
  /** 64 kbit/s, kept for offline use */
  smallUrl: string;
  /** Seconds; some recordings go on after the dua */
  end: number | null;
}

export interface Line {
  id: number;
  instruction: boolean;
  section: boolean;
  repeat: number | null;
  /** Language code → text */
  text: Record<string, string>;
}

export interface Dua extends Omit<DuaSummary, "reciters"> {
  description: string;
  seoDescription: string;
  lines: Line[];
  recitations: Recitation[];
}

interface Row {
  slug: string;
  type: string;
  narrator: string | null;
  book: string | null;
  recommended_recitation_times: RecitationTime[] | null;
  dua_infos: {
    language_code: string;
    title: string | null;
    word_count: number | null;
    description?: string | null;
    seo_description?: string | null;
  }[];
}
interface SummaryRow extends Row {
  dua_recitations: { reciters: { full_name_tl: string } | null }[];
}
interface DetailRow extends Row {
  dua_lines: {
    id: number;
    type: string;
    begin_of_section: boolean;
    repetitions_number: number | null;
    dua_line_texts: { language_code: string; text: string }[];
  }[];
  dua_recitations: {
    uuid: string;
    audio_high_quality_url: string;
    audio_low_quality_url: string;
    shorten_to_ms: number | null;
    reciters: { full_name_tl: string } | null;
  }[];
}

const BASE = "slug,type,narrator,book,recommended_recitation_times";

function base(row: Row) {
  const words = row.dua_infos.find((i) => i.language_code === "ar")?.word_count;
  return {
    slug: row.slug,
    type: row.type,
    narrator: row.narrator,
    book: row.book,
    times: row.recommended_recitation_times ?? [],
    title: Object.fromEntries(row.dua_infos.flatMap((i) => (i.title ? [[i.language_code, i.title.trim()]] : []))),
    minutes: words ? Math.ceil(words / 100) : null,
  };
}

export function useDuas() {
  const { get } = useApi();
  const { locale } = useI18n();

  async function list(query: Record<string, string | number> = {}): Promise<DuaSummary[]> {
    const rows = await get<SummaryRow[]>("duas", {
      select: `${BASE},dua_infos(language_code,title,word_count),dua_recitations(reciters(full_name_tl))`,
      "dua_infos.language_code": `in.(ar,translit,${locale.value})`,
      order: "page_views.desc,slug",
      ...query,
    });
    return rows.map((row) => ({
      ...base(row),
      reciters: [...new Set(row.dua_recitations.map((r) => r.reciters?.full_name_tl ?? "Unknown"))],
    }));
  }

  /** The whole text in Arabic, transliteration and the language of the page; null if there is no such dua */
  async function detail(slug: string): Promise<Dua | null> {
    const languages = `in.(ar,translit,${locale.value})`;
    const [row] = await get<DetailRow[]>("duas", {
      select:
        `${BASE},dua_infos(language_code,title,word_count,description,seo_description),` +
        "dua_lines(id,type,begin_of_section,repetitions_number,dua_line_texts(language_code,text))," +
        "dua_recitations(uuid,audio_high_quality_url,audio_low_quality_url,shorten_to_ms,reciters(full_name_tl))",
      slug: `eq.${slug}`,
      "dua_infos.language_code": languages,
      "dua_lines.dua_line_texts.language_code": languages,
      "dua_lines.order": "line_number",
      "dua_recitations.order": "audio_plays.desc,uuid",
    });
    if (!row) return null;
    const info = row.dua_infos.find((i) => i.language_code === locale.value);
    return {
      ...base(row),
      description: info?.description ?? "",
      seoDescription: info?.seo_description || info?.description || "",
      lines: row.dua_lines.map((l) => ({
        id: l.id,
        instruction: l.type === "INSTRUCTION",
        section: l.begin_of_section,
        repeat: l.repetitions_number,
        text: Object.fromEntries(l.dua_line_texts.map((x) => [x.language_code, x.text])),
      })),
      recitations: row.dua_recitations.map((r) => ({
        uuid: r.uuid,
        reciter: r.reciters?.full_name_tl ?? "Unknown",
        url: r.audio_high_quality_url,
        smallUrl: r.audio_low_quality_url,
        end: r.shorten_to_ms ? r.shorten_to_ms / 1000 : null,
      })),
    };
  }

  /** One more language for a whole dua: line id → text */
  async function translation(slug: string, language: string): Promise<Record<number, string>> {
    const [row] = await get<{ dua_lines: { id: number; dua_line_texts: { text: string }[] }[] }[]>("duas", {
      select: "dua_lines(id,dua_line_texts(text))",
      slug: `eq.${slug}`,
      "dua_lines.dua_line_texts.language_code": `eq.${language}`,
    });
    return Object.fromEntries((row?.dua_lines ?? []).map((l) => [l.id, l.dua_line_texts[0]?.text ?? ""]));
  }

  /** One line in every language */
  const line = (id: number) =>
    get<{ language_code: string; text: string }[]>("dua_line_texts", {
      select: "language_code,text",
      dua_line_id: `eq.${id}`,
    });

  /** Where each line starts in a recording: line id → seconds */
  async function startTimes(uuid: string): Promise<Record<number, number>> {
    const [row] = await get<{ dua_lines_has_recitations: { dua_line_id: number; start_time_in_ms: number }[] }[]>(
      "dua_recitations",
      { select: "dua_lines_has_recitations(dua_line_id,start_time_in_ms)", uuid: `eq.${uuid}` },
    );
    return Object.fromEntries(
      (row?.dua_lines_has_recitations ?? []).map((t) => [t.dua_line_id, t.start_time_in_ms / 1000]),
    );
  }

  return { list, detail, translation, line, startTimes };
}

/** Same addresses as on the old site */
export const duaPath = (dua: { slug: string; type?: string }) =>
  `/${dua.type === "ziyarat" ? "ziyarat" : "duas"}/${dua.slug}`;
export const duaName = (title: Record<string, string>, slug = "") => title.translit || Object.values(title)[0] || slug;
