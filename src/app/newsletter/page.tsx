import { pageMeta } from "@/lib/seo";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata = pageMeta({
  title: "The Eve’s Sisters Newsletter",
  description: "One considered email: research worth knowing about, questions worth asking, and nothing we would not send our own mothers.",
  path: "/newsletter",
});

export default function Newsletter() {
  return (
    <section className="section section-plum" style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <div className="wrap">
        <span className="eyebrow">The newsletter</span>
        <h1 style={{ maxWidth: "16ch" }}>A brighter tomorrow, one stage at a time.</h1>
        <p className="lede" style={{ color: "var(--ivory-2)", marginBottom: 28 }}>
          One considered email. Research worth knowing about, questions worth asking, and nothing we would not send our
          own mothers. Evidence-led guidance on hormones, metabolism and healthy aging. No spam, ever.
        </p>
        <NewsletterForm source="newsletter-page" cta="Join the newsletter" />
      </div>
    </section>
  );
}
