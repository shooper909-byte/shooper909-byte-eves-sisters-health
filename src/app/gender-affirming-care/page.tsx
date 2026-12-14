import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata = pageMeta({
  title: "Gender-Affirming Care & LGBTQ+ Wellness",
  description:
    "An introduction to gender-affirming care and LGBTQ+ whole-person wellness: feminizing, masculinizing and nonbinary care, and questions to ask a clinician.",
  path: "/gender-affirming-care",
});

const sections = [
  {
    id: "feminizing-care",
    title: "Feminizing hormone care",
    intro: "A clinician-guided approach shaped around a person’s goals and whole-person wellbeing.",
    items: ["Estradiol-based hormone therapy", "Testosterone suppression when appropriate", "Regular hormone monitoring", "Personalized treatment planning and ongoing follow-up"],
  },
  {
    id: "masculinizing-care",
    title: "Masculinizing hormone care",
    intro: "Individualized care with goals and monitoring set together with a clinician.",
    items: ["Clinician-directed testosterone therapy", "Hormone and laboratory monitoring", "Personalized treatment goals", "Long-term follow-up and wellness support"],
  },
  {
    id: "nonbinary-care",
    title: "Nonbinary & individualized care",
    intro: "Room for each person’s own definition of wellbeing, without a one-size-fits-all path.",
    items: ["Personalized hormone consultations", "Individualized treatment approaches", "Fertility and reproductive-health discussions", "Long-term care planning"],
  },
  {
    id: "lgbtq-wellness",
    title: "LGBTQ+ whole-person wellness",
    intro: "A broader view of health that makes space for physical, emotional and everyday wellbeing.",
    items: ["Sexual-health conversations and STI screening and prevention", "HIV PrEP evaluation", "Mental-health support and referrals", "Skin, hair and preventive wellness"],
  },
];

export default function GenderAffirmingCare() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <span className="eyebrow">Gender-affirming care & LGBTQ+ wellness</span>
          <h1>All bodies. All identities. All welcome.</h1>
          <p className="lede">
            Your identity deserves respect. Your health deserves personalized attention. Here is a plain-language
            introduction to what gender-affirming care can include, and how to prepare for the conversation.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap read prose">
          <h2>What is gender-affirming care?</h2>
          <p>
            Gender-affirming care is health care that supports a person’s gender identity. It is not one treatment but a
            range of options, from conversations and mental-health support to hormone therapy, chosen together with
            qualified clinicians. There is no single right path, and many people use some options and not others.
          </p>
          {sections.map((s) => (
            <div key={s.id} id={s.id} style={{ scrollMarginTop: 96 }}>
              <h2>{s.title}</h2>
              <p>{s.intro} Care may include:</p>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
          <h2>Questions to bring to a clinician</h2>
          <ul>
            <li>Which options fit my goals, and what are the benefits and risks of each?</li>
            <li>What monitoring or lab work will I need, and how often?</li>
            <li>How could treatment affect fertility, and what are my options to preserve it?</li>
            <li>What does care cost, and what does insurance cover where I live?</li>
            <li>Which mental-health and community supports do you recommend?</li>
          </ul>
          <h2>Finding affirming care</h2>
          <p>
            Look for clinicians and practices that state their experience with gender-affirming care, use your name and
            pronouns, and explain options without pressure. Availability and rules vary by state. Any prescription
            requires an individual evaluation by a licensed clinician.
          </p>
          <p className="notice">
            This page is general education, not medical advice. Read our <Link href="/disclaimer">medical disclaimer</Link>.
            If you are in crisis, call or text 988 to reach the Suicide &amp; Crisis Lifeline.
          </p>
        </div>
      </section>
      <section className="section section-plum">
        <div className="wrap">
          <h2>A place for you. From the very beginning.</h2>
          <p className="lede" style={{ color: "var(--ivory-2)", marginBottom: 24 }}>
            Get new guides on identity, intimacy and whole-person wellness by email.
          </p>
          <NewsletterForm source="gender-affirming-care" />
        </div>
      </section>
    </>
  );
}
