/**
 * Custom Google Analytics 4 events for evevolutionhealth.com.
 *
 * Consent and privacy rules (same as GoogleAnalytics.tsx):
 * - An event is sent only when the visitor accepted analytics AND Global Privacy
 *   Control is off (analyticsAllowed()), and only when gtag has actually loaded.
 * - Only non-personal values are sent: form location labels, a signup type, and
 *   the host + path of an outbound link. Query strings, hashes, email addresses
 *   and anything typed into a form are never included.
 * - No user-provided data / Enhanced Conversions fields are ever set.
 */

import { GA4_MEASUREMENT_ID, analyticsAllowed } from "./analyticsConsent";

export type AnalyticsEventName = "newsletter_signup" | "workbook_waitlist_signup" | "care_site_click";

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  __eveHealthGaLoaded?: boolean;
};

const CARE_SITE_HOSTS = new Set([
  "evevolutionwellness.com",
  "www.evevolutionwellness.com",
  "start.evevolutionwellness.com",
  "care.evevolutionwellness.com",
  "patient.evevolutionwellness.com",
]);

/** The workbook waitlist on /shop uses the newsletter form with this source label. */
export const WORKBOOK_WAITLIST_SOURCE = "shop-waitlist";

/** Send a GA4 event if, and only if, analytics is consented and loaded. Never throws. */
export function trackEvent(name: AnalyticsEventName, params: Record<string, string> = {}): void {
  if (typeof window === "undefined") return;
  try {
    if (!analyticsAllowed()) return;
    const w = window as AnalyticsWindow;
    if (!w.__eveHealthGaLoaded || typeof w.gtag !== "function") return;
    if ((w as unknown as Record<string, unknown>)[`ga-disable-${GA4_MEASUREMENT_ID}`] === true) return;
    w.gtag("event", name, { ...params, page_path: window.location.pathname });
  } catch {
    // Analytics must never break the page.
  }
}

/** Record a successful newsletter or workbook-waitlist signup. `source` is the form's location label. */
export function trackSignupSuccess(source: string): void {
  const safeSource = source.replace(/[^a-zA-Z0-9:_/.-]/g, "").slice(0, 100);
  if (source === WORKBOOK_WAITLIST_SOURCE) {
    trackEvent("workbook_waitlist_signup", { form_source: safeSource });
  } else {
    trackEvent("newsletter_signup", { form_source: safeSource });
  }
}

/** If `href` points to the Eve's Sisters care site, return its host + path (no query or hash). */
export function careSiteLinkTarget(href: string): { link_domain: string; link_url: string } | null {
  try {
    const url = new URL(href, window.location.href);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    const host = url.hostname.toLowerCase();
    if (!CARE_SITE_HOSTS.has(host)) return null;
    return { link_domain: host, link_url: `https://${host}${url.pathname}` };
  } catch {
    return null;
  }
}
