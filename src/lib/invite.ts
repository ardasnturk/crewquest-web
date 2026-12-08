/** Invite codes look like ABCD-123. Accepts lowercase and a missing hyphen; returns null if it is not a valid code. */
export function normalizeCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    // keep the raw value
  }
  const compact = decoded.toUpperCase().replace(/[\s-]/g, "");
  if (!/^[A-Z0-9]{7}$/.test(compact)) return null;
  return `${compact.slice(0, 4)}-${compact.slice(4)}`;
}

/** Raw code from /join/<CODE> (any trailing slash) or from /join/?c=<CODE>. */
export function codeFromLocation(location: Pick<Location, "pathname" | "search">): string | null {
  const match = location.pathname.match(/^\/join\/([^/]+)\/?$/);
  if (match) return match[1];
  return new URLSearchParams(location.search).get("c");
}

/** iPhone, iPod, iPad, including iPadOS which reports a Mac user agent. */
export function isIOS(): boolean {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua)) return true;
  return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
