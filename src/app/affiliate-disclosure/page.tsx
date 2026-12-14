import { pageMeta } from "@/lib/seo";
import { SimplePage } from "@/components/SimplePage";

export const metadata = pageMeta({
  title: "Affiliate Disclosure",
  description: "How Eve’s Sisters earns money from affiliate links and sponsorships, and how we keep editorial decisions independent.",
  path: "/affiliate-disclosure",
});

export default function Affiliate() {
  return (
    <SimplePage eyebrow="Policies" title="Affiliate Disclosure">
      <p>Eve’s Sisters is reader-supported. Some links on this site are affiliate links: if you buy through them, we may earn a commission at no extra cost to you.</p>
      <h2>Our rules</h2>
      <ul>
        <li>Affiliate links and sponsored content are clearly labelled where they appear.</li>
        <li>Partners never pay for editorial coverage and never approve what we write.</li>
        <li>We only recommend products we would recommend to our own families.</li>
        <li>We do not accept affiliate or sponsorship arrangements for prescription medications.</li>
        <li>Where we have a business relationship with a company we mention, we disclose it.</li>
      </ul>
      <p>Questions? Email info@evevolutionhealth.com.</p>
    </SimplePage>
  );
}
