import { HORMONE_WAITLIST_URL, WEIGHT_CARE_URL } from "@/lib/site";

/** The label must match what the reader finds: a waitlist, the weight-management page, or a treatment. */
function calloutText(href: string) {
  if (href === HORMONE_WAITLIST_URL) {
    return {
      eyebrow: "Hormone & menopause care · Opening soon",
      link: "Join the menopause care waitlist →",
      note: "Hormone care at Eve’s Sisters isn’t open yet. Leave your email and we’ll tell you when it is.",
    };
  }
  if (href === WEIGHT_CARE_URL) {
    return { eyebrow: "Eve’s Sisters care", link: "See weight management care at Eve’s Sisters →", note: undefined };
  }
  return { eyebrow: "Eve’s Sisters care", link: "See this treatment at Eve’s Sisters →", note: undefined };
}

export function CareCallout({ href, className }: { href: string; className: string }) {
  const text = calloutText(href);
  return (
    <aside className={className}>
      <span className="eyebrow">{text.eyebrow}</span>
      <a className="treatment-callout-link" href={href}>{text.link}</a>
      {text.note ? <p className="treatment-callout-note">{text.note}</p> : null}
    </aside>
  );
}
