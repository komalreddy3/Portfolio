/**
 * Resolve public asset paths so they work both locally ("/profile.png")
 * and under a GitHub Pages repository subpath (e.g. "/Portfolio/profile.png").
 */
export function assetUrl(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  const base = process.env.PUBLIC_URL || "";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
