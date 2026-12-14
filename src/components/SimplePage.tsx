export function SimplePage({ eyebrow, title, lede, children }: { eyebrow?: string; title: string; lede?: string; children: React.ReactNode }) {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 style={{ maxWidth: "20ch" }}>{title}</h1>
          {lede && <p className="lede">{lede}</p>}
        </div>
      </section>
      <section className="section">
        <div className="wrap"><div className="read prose">{children}</div></div>
      </section>
    </>
  );
}
