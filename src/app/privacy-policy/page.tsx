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
    <SimplePage eyebrow="Policies" title="Privacy Policy" lede="Last updated December 21, 2026">
      <p>This policy explains how {site.legalName} (“Eve’s Sisters”, “we”) handles information on evevolutionhealth.com (the “Site”) and in our emails. The Site is an education publisher. It does not provide medical care and does not ask for health information.</p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Email address</strong>, when you join our newsletter or download a free resource.</li>
        <li><strong>Messages you send us</strong>, such as emails to {site.email}.</li>
        <li><strong>Purchase details</strong>, when you buy a digital product. Payments are processed by our payment provider; we do not store full card numbers.</li>
        <li><strong>Technical data</strong>, such as IP address, browser type and pages visited, collected in server logs by our hosting provider for security and reliability.</li>
        <li><strong>Analytics data</strong>, only if you accept analytics cookies, as described under “Cookies and analytics”.</li>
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
      <p>The Site uses cookies that are strictly necessary for it to work. With your permission, it also uses Google Analytics.</p>
      <p><strong>Google Analytics.</strong> If you choose “Accept analytics” in our cookie banner, we load Google Analytics 4 (measurement ID G-N6ZPQ0LYCE), a service provided by Google, to understand how visitors use the Site. It tells us things like which pages are viewed, how visitors arrived, and general device and browser information. Google Analytics sets cookies named <code>_ga</code> and <code>_ga_N6ZPQ0LYCE</code> to distinguish visits. We use the same Google Analytics property on evevolutionwellness.com, so a visit that continues from this Site to evevolutionwellness.com can be counted as one visit.</p>
      <p>Google Analytics does not load unless you accept. If you decline, or if your browser sends a Global Privacy Control signal, Google Analytics is not loaded and no Google Analytics cookies are set.</p>
      <p><strong>Your cookie choices.</strong> You can change your choice at any time with “Cookie settings” in the footer of every page. If you withdraw consent, we stop loading Google Analytics and remove its cookies from your browser. Your choice is remembered in your browser for up to 12 months. You can also block or delete cookies in your browser settings.</p>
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
