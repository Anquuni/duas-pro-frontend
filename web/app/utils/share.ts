/** The system's share sheet, or the clipboard where there is none. Tells whether something was copied. */
export async function shareOrCopy(data: { title?: string; text?: string; url?: string }): Promise<boolean> {
  if (navigator.share && matchMedia("(pointer: coarse)").matches) {
    await navigator.share(data).catch(() => {}); // Closed again without choosing
    return false;
  }
  await navigator.clipboard.writeText([data.text, data.url].filter(Boolean).join("\n\n"));
  return true;
}
