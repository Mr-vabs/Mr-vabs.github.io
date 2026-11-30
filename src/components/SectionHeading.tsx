export function SectionHeading({ kicker, title, note }: { kicker: string; title: string; note?: string }) {
  return <div className="section-heading"><span className="eyebrow">{kicker}</span><h2>{title}</h2>{note && <p>{note}</p>}</div>;
}
