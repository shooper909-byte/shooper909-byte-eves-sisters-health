"use client";

import { useEffect, useState } from "react";
import {
  CONSENT_CHANGE_EVENT,
  GA4_MEASUREMENT_ID,
  analyticsAllowed,
  clearGoogleAnalyticsCookies,
} from "@/lib/analyticsConsent";

const LINKED_DOMAINS = [
  "evevolutionhealth.com",
  "www.evevolutionhealth.com",
  "evevolutionwellness.com",
  "www.evevolutionwellness.com",
  "start.evevolutionwellness.com",
  "care.evevolutionwellness.com",
  "patient.evevolutionwellness.com",
];

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __eveHealthGaLoaded?: boolean;
};

/**
 * Google Analytics 4 for the "Eve's Sisters" property (properties/571019012).
 * Uses the same measurement ID as evevolutionwellness.com, with cross-domain
 * linking, so a visit that continues from this education site to the care site
 * is counted as one journey.
 *
 * Nothing from Google is requested unless the visitor has accepted analytics
 * in the cookie banner (see CookieConsent).
 */
export function GoogleAnalytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const refresh = () => setAllowed(analyticsAllowed());
    refresh();
    window.addEventListener(CONSENT_CHANGE_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    const w = window as AnalyticsWindow;
    if (!allowed) {
      if (w.__eveHealthGaLoaded) {
        // Consent withdrawn: stop collection, clear cookies and reload without Google Analytics.
        (w as unknown as Record<string, unknown>)[`ga-disable-${GA4_MEASUREMENT_ID}`] = true;
        clearGoogleAnalyticsCookies();
        window.location.reload();
      }
      return;
    }
    if (w.__eveHealthGaLoaded || document.querySelector(`script[src*="gtag/js?id=${GA4_MEASUREMENT_ID}"]`)) return;
    w.__eveHealthGaLoaded = true;
    w.dataLayer = w.dataLayer || [];
    const gtag = function () {
      // gtag expects the arguments object, not an array.
      w.dataLayer!.push(arguments);
    } as (...args: unknown[]) => void;
    w.gtag = gtag;
    gtag("js", new Date());
    gtag("config", GA4_MEASUREMENT_ID, { linker: { domains: LINKED_DOMAINS } });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }, [allowed]);

  return null;
}
