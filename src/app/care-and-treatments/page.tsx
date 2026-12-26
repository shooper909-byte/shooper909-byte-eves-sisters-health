import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { SimplePage } from "@/components/SimplePage";
import { HORMONE_WAITLIST_URL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Care & treatments at Eve’s Sisters",
  description:
    "Every care area and treatment offered by Eve’s Sisters — weight management, hormones and menopause, skin, hair, peptides, rest, sexual wellness and energy — in one directory.",
  path: "/care-and-treatments",
});

const W = "https://evevolutionwellness.com";

type Group = {
  heading: string;
  waitlist?: string;
  hrefs: { label: string; href: string }[];
  treatments: { label: string; slug: string }[];
};

const groups: Group[] = [
  {
    heading: "Weight management",
    hrefs: [{ label: "Weight management", href: `${W}/care/weight-management` }],
    treatments: [
      { label: "Semaglutide", slug: "semaglutide" },
      { label: "Semaglutide ODT (dissolving tablet)", slug: "semaglutide-odt" },
      { label: "Tirzepatide", slug: "tirzepatide" },
      { label: "Tirzepatide ODT (dissolving tablet)", slug: "tirzepatide-odt" },
      { label: "MIC-B12 Lipostat", slug: "mic-b12-lipostat" },
      { label: "Ondansetron", slug: "ondansetron" },
    ],
  },
  {
    heading: "Hormones & menopause",
    waitlist: HORMONE_WAITLIST_URL,
    hrefs: [{ label: "Hormones & menopause", href: `${W}/care/hormones-menopause` }],
    treatments: [
      { label: "Bi-Est", slug: "biest" },
      { label: "Bi-Est + progesterone", slug: "biest-progesterone" },
      { label: "DHEA", slug: "dhea" },
      { label: "Estradiol", slug: "estradiol" },
      { label: "Estradiol patch", slug: "estradiol-patch" },
      { label: "Estradiol + progesterone cream", slug: "estradiol-progesterone-cream" },
      { label: "Estradiol vaginal cream", slug: "estradiol-vaginal-cream" },
      { label: "Estradiol vaginal insert", slug: "estradiol-vaginal-insert" },
      { label: "Estriol vaginal cream", slug: "estriol-vaginal-cream" },
      { label: "Progesterone cream", slug: "progesterone-cream" },
      { label: "Progesterone IR", slug: "progesterone-ir" },
      { label: "Liothyronine", slug: "liothyronine" },
      { label: "T3/T4", slug: "t3-t4" },
    ],
  },
  {
    heading: "Skin & beauty",
    hrefs: [{ label: "Skin & beauty", href: `${W}/care/skin-beauty` }],
    treatments: [
      { label: "Azelaic acid + ivermectin + metronidazole", slug: "azelaic-ivermectin-metronidazole" },
      { label: "Azelaic acid + niacinamide", slug: "azelaic-niacinamide" },
      { label: "Niacinamide + ivermectin + metronidazole", slug: "niacinamide-ivermectin-metronidazole" },
      { label: "Cashmere Cream", slug: "cashmere-cream" },
      { label: "Estriol face cream", slug: "estriol-face-cream" },
      { label: "Estriol + GHK-Cu cream", slug: "estriol-ghk-cu-cream" },
      { label: "GHK-Cu cream", slug: "ghk-cu-cream" },
      { label: "Tretinoin + clindamycin + niacinamide", slug: "tretinoin-clindamycin-niacinamide" },
      { label: "Tretinoin cream", slug: "tretinoin-cream" },
      { label: "Tretinoin foam", slug: "tretinoin-foam" },
      { label: "Tretinoin gel", slug: "tretinoin-gel" },
      { label: "Tretinoin + hyaluronate", slug: "tretinoin-hyaluronate" },
      { label: "Tretinoin + hyaluronate + niacinamide + aloe", slug: "tretinoin-hyaluronate-niacinamide-aloe" },
      { label: "Tretinoin + niacinamide + aloe", slug: "tretinoin-niacinamide-aloe" },
    ],
  },
  {
    heading: "Hair health",
    hrefs: [{ label: "Hair health", href: `${W}/care/hair-health` }],
    treatments: [
      { label: "Biotin + finasteride + minoxidil", slug: "biotin-finasteride-minoxidil" },
      { label: "Dutasteride", slug: "dutasteride" },
      { label: "Finasteride", slug: "finasteride" },
      { label: "Finasteride + minoxidil", slug: "finasteride-minoxidil" },
      { label: "Minoxidil", slug: "minoxidil" },
      { label: "Topical hair solution", slug: "topical-hair-solution" },
      { label: "Topical hair spray foam", slug: "topical-hair-spray-foam" },
      { label: "Lush Lox", slug: "lush-lox" },
    ],
  },
  {
    heading: "Peptides & longevity",
    hrefs: [
      { label: "Peptides", href: `${W}/care/peptides` },
      { label: "Longevity & renewal", href: `${W}/care/longevity-renewal` },
    ],
    treatments: [
      { label: "GHK-Cu injection", slug: "ghk-cu-injection" },
      { label: "Glutathione", slug: "glutathione" },
      { label: "Methylene blue", slug: "methylene-blue" },
      { label: "NAD+", slug: "nad-plus" },
      { label: "NAD+ nasal spray", slug: "nad-plus-nasal-spray" },
      { label: "Sermorelin", slug: "sermorelin" },
      { label: "Low-dose naltrexone", slug: "low-dose-naltrexone" },
    ],
  },
  {
    heading: "Rest & wellbeing",
    hrefs: [{ label: "Rest & wellbeing", href: `${W}/care/rest-wellbeing` }],
    treatments: [{ label: "SleepE", slug: "sleepe" }],
  },
  {
    heading: "Sexual wellness",
    hrefs: [{ label: "Eve’s Secrets", href: `${W}/care/eves-secrets` }],
    treatments: [
      { label: "PT-141", slug: "pt-141" },
      { label: "Fem Max troche", slug: "fem-max-troche" },
      { label: "Olympus troche", slug: "olympus-troche" },
    ],
  },
  {
    heading: "Energy & vitality",
    hrefs: [{ label: "Energy & vitality", href: `${W}/care/energy-vitality` }],
    treatments: [
      { label: "Liothyronine", slug: "liothyronine" },
      { label: "T3/T4", slug: "t3-t4" },
      { label: "NAD+", slug: "nad-plus" },
      { label: "NAD+ nasal spray", slug: "nad-plus-nasal-spray" },
      { label: "MIC-B12 Lipostat", slug: "mic-b12-lipostat" },
      { label: "Methylene blue", slug: "methylene-blue" },
      { label: "Low-dose naltrexone", slug: "low-dose-naltrexone" },
    ],
  },
];

export default function CareAndTreatments() {
  return (
    <SimplePage
      eyebrow="Directory"
      title="Care & treatments at Eve’s Sisters."
      lede="Every care area and treatment Eve’s Sisters offers, in one place."
    >
      <p>
        This education site is published by Eve’s Sisters to explain the conditions, medicines and choices behind
        women’s care. Hands-on care — consultations, prescriptions and treatment plans — is provided through Eve’s
        Sisters at <a href={W}>evevolutionwellness.com</a>. Use this directory to go straight to the care area or
        treatment you want to look into.
      </p>
      {groups.map((g) => (
        <section key={g.heading}>
          <h2>
            {g.hrefs.map((h, i) => (
              <span key={h.href}>
                {i > 0 && " · "}
                <a href={h.href}>{h.label}</a>
              </span>
            ))}
          </h2>
          {g.waitlist && (
            <p>
              This service isn’t open yet. <a href={g.waitlist}>Join the waitlist</a> and we’ll email you when it is.
            </p>
          )}
          {g.treatments.length > 0 && (
            <ul>
              {g.treatments.map((t) => (
                <li key={t.slug}>
                  <a href={`${W}/treatments/${t.slug}`}>{t.label}</a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <p>
        Prescription treatment requires clinician evaluation. Individual results vary.
      </p>
      <p>
        This page is general education, not medical advice. Talk with a licensed clinician about your own health.
        Read our <Link href="/disclaimer">medical disclaimer</Link>.
      </p>
    </SimplePage>
  );
}
