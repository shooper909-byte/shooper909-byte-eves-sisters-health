import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata = pageMeta({
  title: "Workbooks & Trackers",
  description: "Eve’s Sisters workbooks and trackers: symptom logs, appointment prep and stage-by-stage guides for women. Coming soon.",
  path: "/shop",
});

const planned = [
  { title: "Symptom tracker", text: "A simple daily log for cycles, sleep, mood and hot flashes, so patterns are easy to share with a clinician." },
  { title: "Appointment prep sheets", text: "Questions to ask, history to bring and space for notes, so you leave every visit with answers." },
  { title: "Stage-by-stage workbooks", text: "Deeper guides for perimenopause, menopause and healthy aging, built from our most-read topics." },
];

export default function Shop() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow">Workbooks · Coming soon</span>
          <h1>Tools for the conversations that matter</h1>
          <p className="lede">Printable, practical and grounded in evidence. Join the list to be first when they launch.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid grid-2" style={{ alignItems: "start", gap: 48 }}>
          <div className="grid" style={{ gap: 18 }}>
            {planned.map((p) => (
              <div key={p.title} className="card"><div className="card-body">
                <span className="card-meta">Coming soon</span>
                <h3>{p.title}</h3>
                <p className="muted" style={{ margin: 0 }}>{p.text}</p>
              </div></div>
            ))}
          </div>
          <div>
            <Image src="/images/tell-us-about-you.webp" alt="" width={720} height={540} style={{ borderRadius: 18, width: "100%", objectFit: "cover", marginBottom: 28 }} />
            <h2>Be first to know</h2>
            <NewsletterForm source="shop-waitlist" light cta="Notify me" />
          </div>
        </div>
      </section>
    </>
  );
}
