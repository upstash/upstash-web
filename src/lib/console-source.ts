/**
 * Sign-ups happen on console.upstash.com, but GA treats upstash.com as the same
 * site: a visitor who arrives from Google or a blogger's UTM link, reads a few
 * pages here and then opens the console is recorded as direct there. So the
 * visit's own source is remembered for the tab and added to console links: its
 * utm_* tags as they were, and its external referrer as `ga_ref`, which the
 * console reports to GA as the page referrer.
 */

const ENTRY_KEY = "upstash_entry_source";
/** Read by the console, which sends it to GA as `page_referrer`. */
const REFERRER_PARAM = "ga_ref";
// Only the tags attribution needs: utm_term and utm_content can carry an email address.
const UTM_PARAMETER = /^utm_(?:source|medium|campaign|id)$/;
/** GA4's page_referrer limit. */
const MAX_REFERRER_LENGTH = 420;

/** GA4's session timeout: a visit idle longer than this is a new, direct one. */
const ENTRY_TTL_MS = 30 * 60 * 1000;

type EntrySource = { referrer?: string; utm: [string, string][]; at: number };

function readEntry(): EntrySource | undefined {
  const entry = JSON.parse(
    sessionStorage.getItem(ENTRY_KEY) ?? "null",
  ) as EntrySource | null;
  if (!entry || typeof entry.at !== "number") {
    return undefined;
  }
  return Date.now() - entry.at < ENTRY_TTL_MS ? entry : undefined;
}

const isUpstashHost = (host: string) =>
  host === "upstash.com" || host.endsWith(".upstash.com");

/**
 * Remembers this page load's source when it came from outside upstash.com.
 * Any other page load or link click keeps a live entry fresh, as activity
 * keeps a GA session going.
 */
export function recordEntrySource() {
  try {
    const utm = Array.from(
      new URLSearchParams(window.location.search).entries(),
    ).filter(([key, value]) => UTM_PARAMETER.test(key) && value);
    let referrer: string | undefined;
    if (document.referrer) {
      const url = new URL(document.referrer);
      if (url.protocol.startsWith("http") && !isUpstashHost(url.hostname)) {
        // Origin and path only: a referrer's query can hold search terms.
        referrer = `${url.origin}${url.pathname}`.slice(0, MAX_REFERRER_LENGTH);
      }
    }
    if (!referrer && utm.length === 0) {
      touchEntrySource();
      return;
    }
    const entry: EntrySource = { referrer, utm, at: Date.now() };
    sessionStorage.setItem(ENTRY_KEY, JSON.stringify(entry));
  } catch {
    // Storage blocked or a malformed referrer: the console link goes out as is.
  }
}

/** Marks the visit as still active. */
export function touchEntrySource() {
  try {
    const entry = readEntry();
    if (entry) {
      sessionStorage.setItem(
        ENTRY_KEY,
        JSON.stringify({ ...entry, at: Date.now() }),
      );
    }
  } catch {
    // Storage blocked: nothing to keep fresh.
  }
}

/** Adds the remembered source to a console link that has none of its own. */
export function addEntrySource(url: URL) {
  try {
    const entry = readEntry();
    if (!entry) {
      return;
    }
    const hasUtm = Array.from(url.searchParams.keys()).some((key) =>
      key.startsWith("utm_"),
    );
    if (!hasUtm) {
      for (const [key, value] of entry.utm) {
        url.searchParams.set(key, value);
      }
    }
    if (entry.referrer && !url.searchParams.has(REFERRER_PARAM)) {
      url.searchParams.set(REFERRER_PARAM, entry.referrer);
    }
  } catch {
    // Storage blocked or a malformed entry: the link keeps its own params.
  }
}
