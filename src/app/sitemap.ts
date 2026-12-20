import type { MetadataRoute } from "next";
import { getGuides, getMedications } from "@/lib/content";
import { abs } from "@/lib/site";

const staticPaths = [
  "/", "/guides", "/medications", "/gender-affirming-care", "/resources", "/care-and-treatments", "/shop", "/newsletter",
  "/about", "/contact", "/faq", "/disclaimer", "/privacy-policy", "/terms-of-service", "/affiliate-disclosure",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPaths.map((p) => ({ url: abs(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.6 })),
    ...getGuides().map((g) => ({ url: abs(`/guides/${g.slug}`), lastModified: g.updated, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...getMedications().map((m) => ({ url: abs(`/medications/${m.slug}`), lastModified: m.updated, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
