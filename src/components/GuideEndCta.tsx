import Link from "next/link";

/**
 * End-of-guide call to action shown on every guide page (see Article.tsx).
 * Links only to this site's own workbook waitlist (/shop) and newsletter (/newsletter).
 */
export function GuideEndCta() {
  return (
    <aside className="guide-end-cta" aria-labelledby="guide-end-cta-heading">
      <span className="eyebrow">Free tools · Coming soon</span>
      <h2 id="guide-end-cta-heading">Workbooks for the conversations that matter</h2>
      <p>
        Printable symptom trackers, appointment prep sheets and stage-by-stage workbooks, designed to help you get
        more out of every visit with your clinician. Join the list to be first when they launch.
      </p>
      <div className="guide-end-cta-actions">
        <Link href="/shop" className="btn btn-plum">Join the workbook waitlist</Link>
        <Link href="/newsletter" className="btn btn-ghost">Get the newsletter</Link>
      </div>
    </aside>
  );
}
