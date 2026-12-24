"use client";

import { useEffect } from "react";
import { careSiteLinkTarget, trackEvent } from "@/lib/analyticsEvents";

/**
 * Records outbound clicks to the Eve's Sisters care site (evevolutionwellness.com
 * and its subdomains) as the GA4 event "care_site_click".
 *
 * A single delegated listener covers every link on the site, including links
 * inside article HTML. trackEvent() applies the consent and Global Privacy
 * Control checks, so nothing is sent unless analytics is allowed and loaded.
 * Only the link's host and path are sent, never its query string or hash.
 */
export function CareSiteClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const anchor = target?.closest("a[href]");
      if (!anchor) return;
      const link = careSiteLinkTarget(anchor.getAttribute("href") || "");
      if (!link) return;
      trackEvent("care_site_click", { ...link, link_location: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
