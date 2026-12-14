import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "You’re subscribed",
    description: "Your subscription to the Eve’s Sisters newsletter is confirmed.",
    path: "/newsletter/confirmed",
  }),
  robots: { index: false, follow: true },
};

export default function NewsletterConfirmed() {
  return (
    <section className="section section-plum" style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <div className="wrap">
        <span className="eyebrow">Subscription confirmed</span>
        <h1 style={{ maxWidth: "18ch" }}>Welcome to the sisterhood.</h1>
        <p className="lede" style={{ color: "var(--ivory-2)", marginBottom: 28 }}>
          Thank you for confirming. Your welcome email is on its way. If it isn’t in your inbox in a few minutes, check
          your promotions or spam folder and mark us as a safe sender.
        </p>
        <p style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="btn btn-gold" href="/guides">Start with our guides</Link>
          <Link className="btn btn-ghost" href="/">Back to home</Link>
        </p>
      </div>
    </section>
  );
}
