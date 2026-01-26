const ABSOLUTE_URL_RE = /^(?:https?:|data:|blob:|\/\/)/i;

export default function getImageSrc(
  image?: string | null,
  fallbackPublicSrc = "/default-avatar.png"
): string {
  const raw = typeof image === "string" ? image.trim() : "";
  if (!raw) return fallbackPublicSrc;

  const sanitized = raw.replace(/^(?:undefined|null)+/i, "").trim();
  if (!sanitized) return fallbackPublicSrc;
  if (ABSOLUTE_URL_RE.test(sanitized)) return sanitized;

  const base = import.meta.env.VITE_API_URL ? String(import.meta.env.VITE_API_URL) : "";
  if (!base) return sanitized;

  const normalizedBase = base.endsWith("/") ? base.slice(0, -1) : base;
  const normalizedPath = sanitized.startsWith("/") ? sanitized.slice(1) : sanitized;
  return `${normalizedBase}/${normalizedPath}`;
}
