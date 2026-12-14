import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: "60vh" }}>
      <div className="wrap read">
        <span className="eyebrow">404</span>
        <h1>We couldn’t find that page</h1>
        <p className="lede">It may have moved. Our guides are a good place to start.</p>
        <p><Link href="/guides" className="btn btn-plum">Browse the guides</Link></p>
      </div>
    </section>
  );
}
