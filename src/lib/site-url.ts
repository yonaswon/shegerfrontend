import "server-only";

function cleanUrl(value: string | undefined): string {
  const raw = String(value || "").trim();
  if (!raw) return "";
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    const path = url.pathname.replace(/\/+$/, "");
    return url.origin + (path === "/" ? "" : path);
  } catch {
    return "";
  }
}

/**
 * The public frontend address. Explicit SITE_URL wins. Hosting platforms that
 * expose their production URL are detected automatically. Localhost is only
 * the development fallback.
 */
export function getSiteUrl(): string {
  const explicit =
    cleanUrl(process.env.SITE_URL) || cleanUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return explicit;

  const vercel =
    cleanUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
    cleanUrl(process.env.VERCEL_URL);
  if (vercel) return vercel;

  return "http://localhost:3000";
}

export function absoluteUrl(pathname: string): string {
  return getSiteUrl() + (pathname.startsWith("/") ? pathname : "/" + pathname);
}
