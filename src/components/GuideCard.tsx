import Link from "next/link";
import Image from "next/image";
import type { Doc } from "@/lib/content";
import { topics } from "@/lib/site";

export function GuideCard({ g }: { g: Doc }) {
  const topic = topics.find((t) => t.id === g.topic);
  return (
    <Link href={`/guides/${g.slug}`} className="card">
      {g.image && <Image className="card-img" src={g.image} alt="" width={640} height={400} />}
      <div className="card-body">
        <span className="card-meta">{topic?.label ?? "Guide"}{g.readMinutes ? ` · ${g.readMinutes} min read` : ""}</span>
        <h3>{g.title}</h3>
        <p className="muted" style={{ margin: 0 }}>{g.description}</p>
        <span className="card-more">Read the guide →</span>
      </div>
    </Link>
  );
}
