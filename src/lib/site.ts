export const site = {
  name: "Eve’s Sisters",
  tagline: "Evolutional Health",
  legalName: "Eve’s Sisters LLC",
  url: "https://evevolutionhealth.com",
  description:
    "Evidence-led education for women at every stage: perimenopause, menopause, metabolism, skin, sleep and intimacy, explained clearly.",
  email: "info@evevolutionhealth.com",
  phoneDisplay: "(866) 647-1279",
  phoneHref: "tel:+18666471279",
  location: "Houston, Texas",
  logo: "/images/logo.png",
  ogImage: "/images/home-hero-women.webp",
};

export const nav = [
  { href: "/guides", label: "Guides" },
  { href: "/medications", label: "Medicine explainers" },
  { href: "/resources", label: "Resources" },
  { href: "/shop", label: "Workbooks" },
  { href: "/about", label: "About" },
];

export type Topic = { id: string; label: string; blurb: string; image: string };

export const topics: Topic[] = [
  { id: "menopause", label: "Perimenopause & menopause", blurb: "The decade nobody prepared you for.", image: "/images/care-menopause-hormones.webp" },
  { id: "metabolism", label: "Metabolism & weight", blurb: "Metabolic health, without the noise.", image: "/images/care-weight-management.webp" },
  { id: "skin", label: "Skin & hair", blurb: "Skin is an organ before it is an aesthetic.", image: "/images/care-skin-beauty-v3.webp" },
  { id: "sleep", label: "Sleep & rest", blurb: "The half of the work that gets skipped.", image: "/images/care-recovery.webp" },
  { id: "aging", label: "Healthy aging", blurb: "Healthspan is the number that matters.", image: "/images/care-longevity.webp" },
  { id: "intimacy", label: "Intimacy & identity", blurb: "Open conversations about desire, comfort and identity.", image: "/images/topic-identity.webp" },
];

export const abs = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);

/** Care pages on the telehealth site that guides point to. */
export const WEIGHT_CARE_URL = "https://evevolutionwellness.com/care/weight-management";
/**
 * Hormone care is not open yet, so every hormone link goes to its waitlist form.
 * When the service opens, change this one constant and the wording in CareCallout.
 */
export const HORMONE_WAITLIST_URL = "https://evevolutionwellness.com/care/hormones-menopause#hrt-waitlist";
