import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { SimplePage } from "@/components/SimplePage";

export const metadata = pageMeta({
  title: "Terms of Service",
  description: "The terms that apply when you use evevolutionhealth.com, our newsletter and our digital products.",
  path: "/terms-of-service",
});

export default function Terms() {
  return (
    <SimplePage eyebrow="Policies" title="Terms of Service" lede="Last updated December 14, 2026">
      <p>These terms apply to your use of evevolutionhealth.com (the “Site”), our newsletter and our digital products, operated by {site.legalName}. By using the Site you agree to them.</p>
      <h2>Education only</h2>
      <p>The Site provides general wellness education. It is not medical advice and does not create a clinician–patient relationship. Please read our <Link href="/disclaimer">medical disclaimer</Link>.</p>
      <h2>Content and intellectual property</h2>
      <p>All content, design, logos and the Eve’s Sisters name are owned by {site.legalName} or our licensors. You may read and share links to our content for personal, non-commercial use. You may not copy, republish or sell it without our written permission.</p>
      <h2>Digital products</h2>
      <p>Digital products are licensed for your personal use only and may not be shared or resold. Because they are delivered immediately, sales are final unless the law requires otherwise or the product page says differently. If a file doesn’t work, contact us and we will make it right.</p>
      <h2>Third-party links and partners</h2>
      <p>The Site may link to other websites, including affiliate partners. We are not responsible for their content, products or policies. See our <Link href="/affiliate-disclosure">affiliate disclosure</Link>.</p>
      <h2>Acceptable use</h2>
      <p>Don’t misuse the Site: no attempts to disrupt it, scrape it at scale, or access it in ways it was not designed for.</p>
      <h2>Disclaimers and limitation of liability</h2>
      <p>The Site and products are provided “as is”. To the fullest extent permitted by law, {site.legalName} is not liable for indirect or consequential losses arising from your use of the Site, and our total liability is limited to the amount you paid us, if any, in the prior 12 months.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of Texas.</p>
      <h2>Contact</h2>
      <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
    </SimplePage>
  );
}
