"use client";

import { openCookieSettings } from "@/lib/analyticsConsent";

/** Footer link that reopens the analytics cookie choice. */
export function CookieSettingsButton() {
  return (
    <button type="button" className="footer-link-button" onClick={openCookieSettings}>
      Cookie settings
    </button>
  );
}
