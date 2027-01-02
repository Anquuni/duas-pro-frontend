/** The clipboard exists on https only; the old way also works over http in the local network. */
export async function copyText(text: string): Promise<void> {
  if (navigator.clipboard) return navigator.clipboard.writeText(text);
  const field = document.createElement("textarea");
  field.value = text;
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  if (!copied) throw new Error("copy failed");
}

/** The system's share sheet, or the clipboard where there is none. Tells whether something was copied. */
export async function shareOrCopy(data: { title?: string; text?: string; url?: string }): Promise<boolean> {
  if (navigator.share && matchMedia("(pointer: coarse)").matches) {
    await navigator.share(data).catch(() => {}); // Closed again without choosing
    return false;
  }
  await copyText([data.text, data.url].filter(Boolean).join("\n\n"));
  return true;
}
