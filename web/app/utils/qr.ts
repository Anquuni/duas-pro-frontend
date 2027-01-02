import { renderSVG } from "uqr";

/** QR code as the source of an <img> */
export const qrCode = (text: string) => `data:image/svg+xml,${encodeURIComponent(renderSVG(text, { border: 2 }))}`;

/** Without characters that look alike */
export const roomCode = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(5)), (n) => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[n % 31]).join("");
