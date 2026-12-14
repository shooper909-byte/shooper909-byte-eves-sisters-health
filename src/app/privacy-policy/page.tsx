import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { SimplePage } from "@/components/SimplePage";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Eve’s Sisters collects, uses and protects information on evevolutionhealth.com and in our newsletter.",
  path: "/privacy-policy",
});

export default function Privacy() {
  return (
    <SimplePage eyebrow="Policies" title="Privacy Policy" lede="Last updated December 14, 2026">
      <p>This policy explains how {site.legalName} (“Eve’s Sisters”, “we”) handles information on evevolutionhealth.com (the “Site”) and in our emails. The Site is an education publisher. It does not provide medical care and does not ask for health information.</p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Email address</strong>, when you join our newsletter or download a free resource.</li>
        <li><strong>Messages you send us</strong>, such as emails to {site.email}.</li>
        <li><strong>Purchase details</strong>, when you buy a digital product. Payments are processed by our payment provider; we do not store full card numbers.</li>
        <li><strong>Technical data</strong>, such as IP address, browser type and pages visited, collected in server logs by our hosting provider for security and reliability.</li>
      </ul>
      <p>Please do not send us medical details. We do not need them and do not use them.</p>
      <h2>How we use information</h2>
      <ul>
        <li>To send the newsletter and resources you asked for.</li>
        <li>To deliver digital products you buy and provide support.</li>
        <li>To reply to your messages.</li>
        <li>To keep the Site secure and working.</li>
      </ul>
      <p>We do not sell your personal information.</p>
      <h2>Service providers</h2>
      <p>We use trusted providers to run the Site and send email, including website hosting (Vercel) and an email service provider. They process information only on our instructions.</p>
      <h2>Cookies and analytics</h2>
      <p>The Site uses only cookies that are strictly necessary for it to work. If we add analytics or advertising tools in the future, we will update this policy and ask for consent where the law requires it.</p>
      <h2>Affiliate links</h2>
      <p>Some links may be affiliate links. When you click one, the partner may set its own cookies to record the referral, under its own privacy policy.</p>
      <h2>Your choices and rights</h2>
      <p>You can unsubscribe from emails at any time using the link in every email. You can ask us to access, correct or delete your information by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. Depending on where you live, you may have additional rights under state privacy laws.</p>
      <h2>Children</h2>
      <p>The Site is intended for adults and is not directed to children under 13.</p>
      <h2>Changes</h2>
      <p>We will post any changes on this page and update the date above.</p>
      <h2>Contact</h2>
      <p>{site.legalName}, {site.location}. Email: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </SimplePage>
  );
}
