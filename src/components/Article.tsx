import Link from "next/link";
import type { Doc } from "@/lib/content";
import { HORMONE_WAITLIST_URL, WEIGHT_CARE_URL, abs, site } from "@/lib/site";
import { CareCallout } from "./CareCallout";
import { JsonLd } from "./JsonLd";
import { NewsletterForm } from "./NewsletterForm";
import { GuideEndCta } from "./GuideEndCta";

export function Article({
  doc,
  path,
  crumbs,
  eyebrow,
  children,
  footnote,
}: {
  doc: Doc;
  path: string;
  crumbs: { href: string; label: string };
  eyebrow?: string;
  children?: React.ReactNode;
  footnote?: React.ReactNode;
}) {
  const updated = new Date(doc.updated + "T12:00:00Z");
  const heroImage = doc.image ?? site.ogImage;
  const isGuide = path.startsWith("/guides/");
  // The orforglipron price page shows its treatment callout near the top instead of after the FAQs.
  const calloutAtTop = path === "/medications/orforglipron";
  const treatmentCallout = doc.wellnessHref ? (
    <CareCallout href={doc.wellnessHref} className="treatment-callout" />
  ) : null;
  // Menopause guides whose main link is another care area still offer the hormone waitlist.
  const alsoWaitlist =
    isGuide && doc.topic !== "metabolism" && doc.wellnessHref !== HORMONE_WAITLIST_URL;
  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["Article", "MedicalWebPage"],
              headline: doc.h1 ?? doc.title,
              description: doc.description,
              url: abs(path),
              mainEntityOfPage: abs(path),
              dateModified: doc.updated,
              image: abs(doc.image ?? site.ogImage),
              author: { "@type": "Organization", name: `${site.name} editorial team`, url: site.url },
              publisher: { "@id": `${site.url}/#org` },
              inLanguage: "en-US",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: crumbs.label, item: abs(crumbs.href) },
                { "@type": "ListItem", position: 3, name: doc.title, item: abs(path) },
              ],
            },
          ],
        }}
      />
      <header className="article-hero">
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <Link href={crumbs.href}>{crumbs.label}</Link>
            </nav>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1 style={{ maxWidth: doc.h1 ? "28ch" : "22ch" }}>{doc.h1 ?? doc.title}</h1>
            {doc.priceSummaryHtml ? (
              <aside className="price-summary" aria-label="Price summary" dangerouslySetInnerHTML={{ __html: doc.priceSummaryHtml }} />
            ) : null}
            <p className="lede" style={{ maxWidth: "60ch" }}>{doc.description}</p>
            <div className="article-meta">
              <span>By the Eve’s Sisters editorial team</span>
              <span>Updated {updated.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</span>
              {doc.readMinutes && <span>{doc.readMinutes} min read</span>}
            </div>
          </div>
          <img className="article-hero-img" src={heroImage} alt="" />
        </div>
      </header>
      <div className="wrap article-layout">
        <div>
          {calloutAtTop && treatmentCallout ? (
            <div className="treatment-callout-top">
              {treatmentCallout}
              <p className="treatment-callout-extra">
                Prefer to prepare first? <Link href="/shop">Join the workbook waitlist</Link> or{" "}
                <Link href="/newsletter">get the newsletter</Link>.
              </p>
            </div>
          ) : null}
          {children}
          {doc.takeaways?.length ? (
            <aside className="takeaways" aria-label="Key takeaways">
              <h2>Key takeaways</h2>
              <ul>{doc.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
            </aside>
          ) : null}
          <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
          {doc.faqs?.length ? (
            <section className="prose article-faq" aria-labelledby="article-faq-heading">
              <JsonLd
                data={{
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: doc.faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                }}
              />
              <h2 id="article-faq-heading">Frequently asked questions</h2>
              {doc.faqs.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>
          ) : null}
          {!calloutAtTop && treatmentCallout}
          {alsoWaitlist ? (
            <p className="treatment-callout-extra">
              Interested in hormone care? It isn’t open yet.{" "}
              <a href={HORMONE_WAITLIST_URL}>Join the menopause care waitlist</a>.
            </p>
          ) : null}
          {isGuide ? <GuideEndCta /> : null}
          <div className="notice">
            {footnote}
            <p>
              This page is general education, not medical advice. Talk with a licensed clinician about your own
              health. Read our <Link href="/disclaimer">medical disclaimer</Link>.
            </p>
          </div>
        </div>
        <aside className="aside-stack">
          {doc.wellnessHref ? (
            <CareCallout href={doc.wellnessHref} className="aside-box aside-cta" />
          ) : null}
          <div className="aside-box">
            <span className="eyebrow">Explore care</span>
            <h2>Explore Eve's Sisters care</h2>
            <ul className="aside-links">
              <li><a href={WEIGHT_CARE_URL}>Weight management</a></li>
              <li><a href={HORMONE_WAITLIST_URL}>Hormones &amp; menopause (waitlist)</a></li>
              <li><a href="https://evevolutionwellness.com/care/skin-beauty">Skin &amp; beauty</a></li>
              <li><a href="https://evevolutionwellness.com/care/hair-health">Hair health</a></li>
              <li><a href="https://evevolutionwellness.com/care/peptides">Peptides</a></li>
              <li><a href="https://evevolutionwellness.com/care/longevity-renewal">Longevity &amp; renewal</a></li>
              <li><a href="https://evevolutionwellness.com/care/rest-wellbeing">Rest &amp; wellbeing</a></li>
              <li><a href="https://evevolutionwellness.com/care/energy-vitality">Energy &amp; vitality</a></li>
              <li><a href="https://evevolutionwellness.com/care/eves-secrets">Eve's Secrets</a></li>
            </ul>
          </div>
          <div className="aside-box">
            <span className="eyebrow">The newsletter</span>
            <h2>Research worth knowing, questions worth asking</h2>
            <NewsletterForm source={`article:${path}`} light />
          </div>
        </aside>
      </div>
    </article>
  );
}
