import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { SimplePage } from "@/components/SimplePage";

export const metadata = pageMeta({
  title: "About Us: Menopause & Hormone Health Guides for Women",
  description:
    "Eve’s Sisters publishes clear, evidence-led guides for women on perimenopause, menopause, hormone therapy costs, metabolism, sleep and healthy aging.",
  path: "/about",
});

export default function About() {
  return (
    <SimplePage eyebrow="Our story" title="About Eve’s Sisters." lede="The Evolution of a Woman’s Body. Women’s needs change. Feeling heard should remain a constant.">
      <h2 id="philosophy">Every stage. Every shift. Every woman.</h2>
      <p>
        Women’s health has been under-researched, under-funded and under-explained for generations. Eve’s Sisters
        exists to close part of that gap with clear, evidence-led education about the changes women actually live
        through: perimenopause and menopause, metabolism and weight, skin and hair, sleep, intimacy and healthy aging.
      </p>
      <h2>What we believe</h2>
      <ul>
        <li><strong>Listen first.</strong> Individual experiences deserve attention.</li>
        <li><strong>Explain clearly.</strong> Costs, options and trade-offs should be understandable before you decide anything.</li>
        <li><strong>Respect individuality.</strong> No single plan fits every woman.</li>
        <li><strong>Say what we don’t know.</strong> When the evidence is unsettled, we say so.</li>
      </ul>
      <h2>What we are, and what we are not</h2>
      <p>
        Eve’s Sisters is an education and lifestyle publisher. We do not provide medical care, prescribe or sell
        medications, or collect health information. Our guides are written to help you prepare for conversations with
        your own clinician, never to replace them.
      </p>
      <h2>How we keep the lights on</h2>
      <p>
        We earn money through our own digital products, such as workbooks and trackers, and through clearly disclosed
        sponsorships and affiliate partnerships. Partners never pay for editorial coverage or approve what we write.
        See our <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
      </p>
      <p><Link href="/guides" className="btn btn-plum">Read the guides</Link></p>
      <p className="small muted">
        Looking for care options? See the <Link href="/care-and-treatments">Care &amp; treatments directory</Link>.
      </p>
    </SimplePage>
  );
}
