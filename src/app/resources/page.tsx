import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Resources",
  description: "Eve’s Sisters resources: guides, medicine explainers, workbooks, FAQs and our medical disclaimer.",
  path: "/resources",
});

const items = [
  { href: "/guides", title: "Guides", text: "Plain-language guides to perimenopause, hormone therapy costs, GLP-1 medicines and more." },
  { href: "/medications", title: "Medicine explainers", text: "What brand-name medicines are, how they’re used and what affects their cost." },
  { href: "/gender-affirming-care", title: "Gender-affirming care", text: "An introduction to gender-affirming care and LGBTQ+ whole-person wellness." },
  { href: "/shop", title: "Workbooks", text: "Trackers and appointment-prep workbooks, coming soon." },
  { href: "/faq", title: "Frequently asked questions", text: "Who we are, how we work and how we earn money." },
  { href: "/disclaimer", title: "Medical disclaimer", text: "Why our content is education, not medical advice." },
];

export default function Resources() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow">Clear information. Thoughtful support.</span>
          <h1>Resources</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid grid-3">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="card">
              <div className="card-body">
                <h3>{i.title}</h3>
                <p className="muted" style={{ margin: 0 }}>{i.text}</p>
                <span className="card-more">Open →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
