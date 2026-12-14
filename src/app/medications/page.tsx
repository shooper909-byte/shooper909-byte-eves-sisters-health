import Link from "next/link";
import { getMedications } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Medicine explainers",
  description:
    "Plain-language explainers on brand-name GLP-1 medicines: Wegovy, Zepbound, Mounjaro and orforglipron. What they are, how they’re used and what affects cost.",
  path: "/medications",
});

export default function MedicationsPage() {
  const meds = getMedications();
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow">Medicine explainers</span>
          <h1>Know the name before the appointment</h1>
          <p className="lede">
            Neutral, plain-language explainers on brand-name medicines women often ask about. We don’t prescribe or
            sell any of them.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 id="weight-management">GLP-1 and related medicines</h2>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {meds.map((m) => (
              <Link key={m.slug} href={`/medications/${m.slug}`} className="card">
                <div className="card-body">
                  <span className="card-meta">Brand-name · {m.maker}</span>
                  <h3>{m.title}</h3>
                  <p className="muted" style={{ margin: 0 }}>{m.form}</p>
                  <span className="card-more">Read the explainer →</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="notice">
            Wegovy is a registered trademark of Novo Nordisk. Zepbound, Mounjaro and Foundayo are trademarks of Eli Lilly
            and Company. Eve’s Sisters is not affiliated with or endorsed by either company.
          </p>
        </div>
      </section>
    </>
  );
}
