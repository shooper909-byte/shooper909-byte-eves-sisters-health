import Link from "next/link";
import { getGuides, getMedications } from "@/lib/content";
import { topics } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { GuideCard } from "@/components/GuideCard";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata = pageMeta({
  title: "Guides",
  description:
    "Plain-language guides for women on perimenopause, menopause, hormone therapy costs, GLP-1 medicines, skin, sleep and intimacy.",
  path: "/guides",
});

export default function GuidesPage() {
  const guides = getGuides();
  const medications = getMedications();
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow">Guides</span>
          <h1>Plain-language guides for every stage</h1>
          <p className="lede">Evidence-led explainers that help you understand what is happening and what to ask next.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {topics.map((t) => {
            const list = guides.filter((g) => g.topic === t.id);
            return (
              <div key={t.id} id={t.id} style={{ marginBottom: 64, scrollMarginTop: 96 }}>
                <h2>{t.label}</h2>
                <p className="muted">{t.blurb}</p>
                {list.length ? (
                  <div className="grid grid-3" style={{ marginTop: 24 }}>
                    {list.map((g) => <GuideCard key={g.slug} g={g} />)}
                  </div>
                ) : (
                  <p className="small muted" style={{ fontStyle: "italic" }}>
                    New guides on this topic are in the works. Join the newsletter to hear when they’re published.
                  </p>
                )}
              </div>
            );
          })}
          <div id="medicine-explainers" style={{ marginBottom: 64, scrollMarginTop: 96 }}>
            <h2>Medicine explainers</h2>
            <p className="muted">Plain-language pages on brand-name medicines women often ask about, including cost.</p>
            <ul>
              {medications.map((m) => (
                <li key={m.slug}>
                  <Link href={`/medications/${m.slug}`}>
                    {m.slug === "orforglipron" ? "Orforglipron (Foundayo) price" : m.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="small muted" style={{ marginBottom: 40 }}>
            Looking for care options? See the <Link href="/care-and-treatments">Care &amp; treatments directory</Link>.
          </p>
          <div style={{ background: "var(--ivory)", borderRadius: 18, padding: 32 }}>
            <h2>Get new guides by email</h2>
            <NewsletterForm source="guides" light />
          </div>
        </div>
      </section>
    </>
  );
}
