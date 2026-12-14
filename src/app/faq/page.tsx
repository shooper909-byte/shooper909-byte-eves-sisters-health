import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { SimplePage } from "@/components/SimplePage";

export const metadata = pageMeta({
  title: "Frequently Asked Questions",
  description: "Answers about Eve’s Sisters: who writes our guides, whether we give medical advice, how we earn money and how the newsletter works.",
  path: "/faq",
});

const faqs: { q: string; a: string }[] = [
  { q: "Is Eve’s Sisters a medical provider?", a: "No. Eve’s Sisters is an education and lifestyle publisher. We don’t provide medical care, prescribe or sell medications, or collect health information." },
  { q: "Is anything on this site medical advice?", a: "No. Our guides are general education. They can help you prepare questions for a clinician, but they can’t account for your history, medications or circumstances." },
  { q: "Who writes the guides?", a: "The Eve’s Sisters editorial team, working from the best available evidence at the time of writing. Each guide shows the date it was last updated." },
  { q: "How does Eve’s Sisters make money?", a: "Through our own digital products, such as workbooks and trackers, and through clearly disclosed sponsorships and affiliate partnerships. Partners never pay for editorial coverage." },
  { q: "What will I get from the newsletter?", a: "One considered email: research worth knowing about and questions worth asking. You can unsubscribe at any time with one click." },
  { q: "Where did the pricing and medication pages go?", a: "Eve’s Sisters now focuses on independent education. Clinical program pages have moved off this site, and their old links redirect automatically." },
  { q: "What should I do in an emergency?", a: "Call 911 or seek immediate medical attention. This site is not for emergencies." },
];

export default function Faq() {
  return (
    <SimplePage eyebrow="Help" title="Frequently Asked Questions">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <div className="faq">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      <p style={{ marginTop: 32 }}>Still have a question? <Link href="/contact">Contact us</Link>.</p>
    </SimplePage>
  );
}
