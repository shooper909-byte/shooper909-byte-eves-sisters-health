import { notFound } from "next/navigation";
import { getGuide, getGuides } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { topics } from "@/lib/site";
import { Article } from "@/components/Article";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMeta({ title: g.seoTitle ?? g.title, description: g.description, path: `/guides/${g.slug}`, image: g.image, type: "article" });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const topic = topics.find((t) => t.id === g.topic);
  const compounded = g.html.includes("compounded") || g.slug.includes("tirzepatide");
  return (
    <Article
      doc={g}
      path={`/guides/${g.slug}`}
      crumbs={{ href: "/guides", label: "Guides" }}
      eyebrow={topic?.label}
      footnote={
        compounded ? (
          <p>
            Compounded medications are not FDA-approved. The FDA does not verify the safety, effectiveness or quality
            of compounded medications. All treatment decisions should be made with a licensed medical provider.
          </p>
        ) : null
      }
    />
  );
}
