import Link from "next/link";
import { site } from "@/lib/site";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand" aria-label={`${site.name} home`}>
              <span className="brand-name">Eve’s Sisters</span>
              <span className="brand-tag">{site.tagline}</span>
            </Link>
            <p style={{ marginTop: 18, maxWidth: "34ch" }}>
              Evidence-led education for women at every stage of life. Mind · Body · Beauty · Healthy aging.
            </p>
          </div>
          <div>
            <h2>Learn</h2>
            <ul>
              <li><Link href="/guides">Guides</Link></li>
              <li><Link href="/medications">Medicine explainers</Link></li>
              <li><Link href="/gender-affirming-care">Gender-affirming care</Link></li>
              <li><Link href="/resources">Resources</Link></li>
              <li><Link href="/care-and-treatments">Care &amp; treatments</Link></li>
              <li><Link href="/shop">Workbooks</Link></li>
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/newsletter">Newsletter</Link></li>
            </ul>
          </div>
          <div>
            <h2>Policies</h2>
            <ul>
              <li><Link href="/disclaimer">Medical disclaimer</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service">Terms of Service</Link></li>
              <li><Link href="/affiliate-disclosure">Affiliate disclosure</Link></li>
              <li><CookieSettingsButton /></li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <p style={{ margin: 0 }}>
            Eve’s Sisters publishes general wellness education. Nothing on this site is medical advice, diagnosis or
            treatment, and it is not a substitute for care from a qualified clinician. We do not prescribe or sell
            medications. In an emergency, call 911.
          </p>
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} {site.legalName}. Eve’s Sisters is a trade name of {site.legalName}, {site.location}.
          </p>
        </div>
      </div>
    </footer>
  );
}
