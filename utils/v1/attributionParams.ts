/**
 * Query parameters that carry marketing attribution: UTM campaign tags,
 * the site's own `?ref=` placement tag, and ad-platform click IDs. They
 * are Marketing data, so page details sent with Performance consent alone
 * (utils/v1/formSubmit.ts) drop them from URLs and query strings.
 */
const ATTRIBUTION_PARAMS = new Set([
  "ref",
  // Ad-platform click IDs: Google, Meta, Microsoft, LinkedIn, X, TikTok, Reddit.
  "gclid",
  "gbraid",
  "wbraid",
  "dclid",
  "fbclid",
  "msclkid",
  "li_fat_id",
  "twclid",
  "ttclid",
  "rdt_cid",
]);

export function isAttributionParam(name: string): boolean {
  const key = name.toLowerCase();
  return key.startsWith("utm_") || ATTRIBUTION_PARAMS.has(key);
}

/**
 * `search` (as in `location.search`, with or without the leading `?`)
 * without attribution parameters. Returns "" when nothing else is left,
 * and the input unchanged when it carries no attribution.
 */
export function stripAttributionFromSearch(search: string): string {
  if (!search) return search;
  const params = new URLSearchParams(search);
  const names = Array.from(new Set(params.keys()));
  const drop = names.filter(isAttributionParam);
  if (!drop.length) return search;
  for (const name of drop) params.delete(name);
  const rest = params.toString();
  return rest ? `?${rest}` : "";
}

/**
 * An absolute URL (a page URL or `document.referrer`) without attribution
 * parameters, hash kept. A value that does not parse as a URL loses its
 * whole query string rather than risk sending attribution.
 */
export function stripAttributionFromUrl(url: string): string {
  if (!url) return url;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    const hashAt = url.indexOf("#");
    const hash = hashAt === -1 ? "" : url.slice(hashAt);
    const base = hashAt === -1 ? url : url.slice(0, hashAt);
    const queryAt = base.indexOf("?");
    return queryAt === -1 ? url : `${base.slice(0, queryAt)}${hash}`;
  }
  const search = stripAttributionFromSearch(parsed.search);
  if (search === parsed.search) return url;
  parsed.search = search;
  return parsed.toString();
}
