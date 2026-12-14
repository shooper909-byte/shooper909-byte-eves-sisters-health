import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { SimplePage } from "@/components/SimplePage";

export const metadata = pageMeta({
  title: "Contact",
  description: "Contact Eve’s Sisters about our guides, partnerships, press or the newsletter.",
  path: "/contact",
});

export default function Contact() {
  return (
    <SimplePage eyebrow="Contact" title="We’d love to hear from you" lede="Questions about a guide, partnership ideas, press requests or newsletter help.">
      <ul>
        <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>
        <li>Phone: <a href={site.phoneHref}>{site.phoneDisplay}</a></li>
        <li>{site.legalName}, {site.location}</li>
      </ul>
      <p>
        Please don’t send personal medical details. We can’t give individual medical advice. For questions about your
        own health, speak with a licensed clinician. In an emergency, call 911.
      </p>
      <h2>Partnerships</h2>
      <p>
        We work with a small number of brands whose products we would recommend to our own families. Email us with
        “Partnership” in the subject line.
      </p>
    </SimplePage>
  );
}
