"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  OPEN_SETTINGS_EVENT,
  globalPrivacyControlEnabled,
  readAnalyticsChoice,
  saveAnalyticsChoice,
} from "@/lib/analyticsConsent";

/**
 * Lightweight analytics cookie choice. Shown until the visitor accepts or
 * declines, and again when "Cookie settings" is used in the footer.
 * Google Analytics loads only after "Accept analytics".
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setGpc(globalPrivacyControlEnabled());
    if (readAnalyticsChoice() === null) setOpen(true);
    const show = () => {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setGpc(globalPrivacyControlEnabled());
      setOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, show);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, show);
  }, []);

  function choose(granted: boolean) {
    saveAnalyticsChoice(granted ? "granted" : "denied");
    setOpen(false);
    returnFocus.current?.focus();
  }

  if (!open) return null;
  return (
    <div className="cookie-consent" role="dialog" aria-modal="false" aria-labelledby="cookie-consent-title" ref={panel} tabIndex={-1}>
      <p id="cookie-consent-title" className="cookie-consent-title">Cookies for analytics</p>
      <p>
        We would like to use Google Analytics to understand how visitors use this site. It loads only if you accept.
        See our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
      {gpc && <p className="cookie-consent-note">Your browser&rsquo;s Global Privacy Control signal is on, so analytics stays off.</p>}
      <div className="cookie-consent-actions">
        <button type="button" className="btn btn-plum" onClick={() => choose(true)} disabled={gpc}>Accept analytics</button>
        <button type="button" className="btn btn-ghost" onClick={() => choose(false)}>Decline</button>
      </div>
    </div>
  );
}
