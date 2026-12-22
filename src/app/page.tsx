import Link from "next/link";
import Image from "next/image";
import { getGuides } from "@/lib/content";
import { topics } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { GuideCard } from "@/components/GuideCard";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata = pageMeta({
  title: "Eve’s Sisters — Women’s Health Education for Every Stage",
  description:
    "Evidence-led guides for women on perimenopause, menopause, hormone therapy costs, metabolism, skin, sleep and intimacy. Clear, independent, written for every stage.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  const guides = getGuides();
  return (
    <>
      <section className="hero">
        <Image className="hero-img" src="/images/home-hero-women.webp" alt="Five women of different ages and backgrounds standing together" fill priority sizes="100vw" />
        <div className="wrap">
          <span className="eyebrow">Women’s health education for every stage</span>
          <h1>Your body evolves. <em>Your understanding</em> should too.</h1>
          <p className="lede">
            Clear, evidence-led guides on perimenopause, menopause, metabolism, skin, sleep and intimacy, so you can
            walk into every health conversation informed.
          </p>
          <div className="hero-actions">
            <Link href="/guides" className="btn btn-gold">Explore the guides</Link>
            <Link href="/newsletter" className="btn btn-ghost">Get the newsletter</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Most read</span>
              <h2>Start with the questions women ask most</h2>
            </div>
            <Link href="/guides" className="btn btn-plum">All guides</Link>
          </div>
          <div className="grid grid-3">
            {guides.map((g) => <GuideCard key={g.slug} g={g} />)}
          </div>
          <p className="muted" style={{ marginTop: 28 }}>
            Comparing medicine costs? Our explainer on the{" "}
            <Link href="/medications/orforglipron">orforglipron (Foundayo) price</Link> covers Lilly’s published
            self-pay, insurance and Medicare figures, and the questions to ask before you start.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Explore by topic</span>
              <h2>Every stage. Every shift. Every woman.</h2>
            </div>
          </div>
          <div className="grid grid-3">
            {topics.map((t) => (
              <Link key={t.id} href={`/guides#${t.id}`} className="topic">
                <Image src={t.image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" />
                <div className="topic-body">
                  <h3>{t.label}</h3>
                  <p>{t.blurb}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <span className="eyebrow">Why Eve’s Sisters</span>
          <h2 style={{ maxWidth: "20ch" }}>More than wellness information. A movement for women.</h2>
          <p className="lede" style={{ maxWidth: "60ch", marginBottom: 48 }}>
            Women’s health has been under-researched, under-funded and under-explained for generations. We are
            building a more thoughtful place for evidence-led education and clearer conversations.
          </p>
          <div className="pillars">
            <div className="pillar">
              <h3>Evidence-led</h3>
              <p className="muted">We work from the best available evidence and say plainly when a question is unsettled.</p>
            </div>
            <div className="pillar">
              <h3>Independent</h3>
              <p className="muted">We don’t prescribe or sell medications. Our job is to help you ask better questions.</p>
            </div>
            <div className="pillar">
              <h3>Privacy-minded</h3>
              <p className="muted">No health questionnaires, no patient data. Read freely.</p>
            </div>
            <div className="pillar">
              <h3>Every stage</h3>
              <p className="muted">From your first irregular cycle in your 40s to healthy aging and beyond.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid grid-2" style={{ alignItems: "center", gap: 48 }}>
          <Image src="/images/choose-your-path.webp" alt="A woman at home reading on a laptop" width={720} height={540} style={{ borderRadius: 18, width: "100%", objectFit: "cover" }} />
          <div>
            <span className="eyebrow">Coming soon</span>
            <h2>Workbooks for the conversations that matter</h2>
            <p className="lede">
              Printable symptom trackers, appointment prep sheets and stage-by-stage workbooks, designed to help you
              get more out of every visit with your clinician.
            </p>
            <Link href="/shop" className="btn btn-plum">See what’s coming</Link>
          </div>
        </div>
      </section>

      <section className="section section-plum">
        <div className="wrap">
          <span className="eyebrow">Join us</span>
          <h2>A brighter tomorrow, one stage at a time.</h2>
          <p className="lede" style={{ color: "var(--ivory-2)", marginBottom: 28 }}>
            One considered email. Research worth knowing about, questions worth asking, and nothing we would not send
            our own mothers.
          </p>
          <NewsletterForm source="home" />
        </div>
      </section>
    </>
  );
}
