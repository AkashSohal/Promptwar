type HeaderGetter = { get(name: string): string | null };

function isLocalHost(host: string) {
  return /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(host);
}

export function normalizeOrigin(value?: string | null): string | null {
  if (!value) return null;

  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : isLocalHost(trimmed)
      ? `http://${trimmed}`
      : `https://${trimmed}`;

  try {
    return new URL(withProtocol).origin;
  } catch {
    return null;
  }
}

export function resolveOrigin(headersLike: HeaderGetter, fallback?: string | null): string {
  const configured = normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  if (configured) return configured;

  const forwardedHost = headersLike.get("x-forwarded-host")?.split(",")[0]?.trim();
  const forwardedProto = headersLike.get("x-forwarded-proto")?.split(",")[0]?.trim();

  if (forwardedHost) {
    const origin = normalizeOrigin(`${forwardedProto || "https"}://${forwardedHost}`);
    if (origin) return origin;
  }

  const host = headersLike.get("host")?.split(",")[0]?.trim();
  if (host) {
    const proto = forwardedProto || (isLocalHost(host) ? "http" : "https");
    const origin = normalizeOrigin(`${proto}://${host}`);
    if (origin) return origin;
  }

  return normalizeOrigin(fallback) ?? "http://localhost:3000";
}
