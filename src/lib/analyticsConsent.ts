/**
 * Analytics consent for Google Analytics 4 on evevolutionhealth.com.
 *
 * Google Analytics is not loaded at all until the visitor chooses "Accept
 * analytics". The choice is kept in this browser's localStorage for up to
 * 12 months. Global Privacy Control is treated as a decline.
 */

export const GA4_MEASUREMENT_ID = "G-N6ZPQ0LYCE";

const STORAGE_KEY = "eve_health_analytics_consent";
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export const CONSENT_CHANGE_EVENT = "eve-health-analytics-consent-change";
export const OPEN_SETTINGS_EVENT = "eve-health-open-cookie-settings";

export type AnalyticsChoice = "granted" | "denied";

export function globalPrivacyControlEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

/** The visitor's saved choice, or null if they have not answered (or the answer expired). */
export function readAnalyticsChoice(): AnalyticsChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
    if (
      saved &&
      (saved.choice === "granted" || saved.choice === "denied") &&
      typeof saved.at === "number" &&
      Date.now() - saved.at < MAX_AGE_MS
    ) {
      return saved.choice;
    }
  } catch {
    // Storage unavailable or unreadable: treat as no answer.
  }
  return null;
}

/** True only when the visitor accepted analytics and Global Privacy Control is off. */
export function analyticsAllowed(): boolean {
  return !globalPrivacyControlEnabled() && readAnalyticsChoice() === "granted";
}

export function saveAnalyticsChoice(choice: AnalyticsChoice): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // If storage is unavailable the choice applies to this page only.
  }
  if (choice === "denied") clearGoogleAnalyticsCookies();
  window.dispatchEvent(new CustomEvent<AnalyticsChoice>(CONSENT_CHANGE_EVENT, { detail: choice }));
}

/** Remove Google Analytics cookies (_ga, _ga_*) from this site after a withdrawal. */
export function clearGoogleAnalyticsCookies(): void {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  const domains = ["", host, "." + host, "." + host.replace(/^www\./, "")];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !(name === "_ga" || name.startsWith("_ga_"))) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? "; domain=" + domain : ""}`;
    }
  }
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
