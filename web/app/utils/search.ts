/** Search in titles that forgives spelling: "kumail", "Kumayl" and "كميل" all find Dua Kumayl. */
export function fold(text: string): string {
  return (
    text
      .toLowerCase()
      // Arabic letters with several spellings, before NFD takes them apart
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .normalize("NFD")
      // Accents, Arabic vowel signs, tatweel, all kinds of apostrophes
      .replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u0640'’‘ʿʾ`]/g, "")
      .replace(/ß/g, "ss")
      .replace(/sch/g, "sh")
      .replace(/dsh|dj/g, "j")
      .replace(/ou|oo/g, "u")
      .replace(/ee/g, "i")
      .replace(/ai|ei|ay/g, "ey")
      .replace(/th/g, "t")
      .replace(/dh/g, "d")
      .replace(/([a-z])\1/g, "$1")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim()
  );
}

/** Whether a and b differ by at most `max` letters */
function close(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(row[j]! + 1, next[j - 1]! + 1, row[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length]! <= max;
}

/** Every word of the query has to appear, as part of a word or nearly spelled like one. */
export function matches(query: string, texts: string[]): boolean {
  const words = fold(query).split(" ").filter(Boolean);
  const text = fold(texts.join(" "));
  const candidates = text.split(" ");
  return words.every((w) => {
    if (text.includes(w)) return true;
    const max = w.length >= 7 ? 2 : w.length >= 4 ? 1 : 0;
    return max > 0 && candidates.some((c) => close(w, c, max) || close(w, c.slice(0, w.length), max));
  });
}
