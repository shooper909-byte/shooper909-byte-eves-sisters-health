import { notFound } from "next/navigation";
import { getMedication, getMedications } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { Article } from "@/components/Article";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getMedications().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const m = getMedication(slug);
  if (!m) return {};
  return pageMeta({ title: m.seoTitle ?? m.title, description: m.description, path: `/medications/${m.slug}`, type: "article" });
}

export default async function MedicationPage({ params }: Props) {
  const { slug } = await params;
  const m = getMedication(slug);
  if (!m) notFound();
  return (
    <Article
      doc={m}
      path={`/medications/${m.slug}`}
      crumbs={{ href: "/medications", label: "Medicine explainers" }}
      eyebrow={`Brand-name · ${m.maker}`}
      footnote={
        <p>
          Wegovy is a registered trademark of Novo Nordisk. Zepbound, Mounjaro and Foundayo are trademarks of Eli Lilly
          and Company. Eve’s Sisters is not affiliated with or endorsed by either company, and does not prescribe, sell
          or dispense any medication. Brand-name medications are dispensed by licensed pharmacies only when a licensed
          provider prescribes them.
        </p>
      }
    >
      <dl className="facts">
        <div><dt>Made by</dt><dd>{m.maker}</dd></div>
        <div><dt>Form</dt><dd>{m.form}</dd></div>
        <div><dt>Approval status</dt><dd>{m.status}</dd></div>
      </dl>
    </Article>
  );
}
