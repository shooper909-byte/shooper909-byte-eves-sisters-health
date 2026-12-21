import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type Faq = { q: string; a: string };

export type Doc = {
  slug: string;
  title: string;
  h1?: string;
  seoTitle?: string;
  description: string;
  topic?: string;
  readMinutes?: number;
  updated: string;
  image?: string;
  wellnessHref?: string;
  // medicine explainers
  maker?: string;
  form?: string;
  status?: string;
  html: string;
  takeaways?: string[];
  priceSummary?: string;
  priceSummaryHtml?: string;
  faqs?: Faq[];
};

const root = path.join(process.cwd(), "content");

// Reading time is calculated from the text (about 200 words a minute) so it
// can't drift from the content the way a hand-entered number does.
function readingMinutes(markdown: string): number {
  const text = markdown
    .replace(/\]\([^)]*\)/g, "]") // drop link URLs, keep link text
    .replace(/[#*_>`|-]/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function load(dir: string): Doc[] {
  const full = path.join(root, dir);
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(full, f), "utf8"));
      return {
        ...(data as Omit<Doc, "slug" | "html">),
        updated: data.updated instanceof Date ? data.updated.toISOString().slice(0, 10) : String(data.updated),
        slug: f.replace(/\.md$/, ""),
        readMinutes: readingMinutes(content),
        html: marked.parse(content, { async: false }) as string,
        priceSummaryHtml: data.priceSummary
          ? (marked.parse(String(data.priceSummary), { async: false }) as string)
          : undefined,
      };
    })
    .sort((a, b) => (a.title > b.title ? 1 : -1));
}

export const getGuides = () => load("guides");
export const getGuide = (slug: string) => getGuides().find((g) => g.slug === slug);
export const getMedications = () => load("medications");
export const getMedication = (slug: string) => getMedications().find((m) => m.slug === slug);
