import { profile } from "../data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function MoreAbout() {
 return <section className="section-wrap section-block" id="about">
  <SectionHeading kicker="A LITTLE MORE CONTEXT" title="Always learning. Always tinkering." />
  <div className="about-grid"><Reveal><article className="about-card"><span className="about-icon">✳</span><h3>Education</h3>{profile.education.map(e => <div className="plain-entry" key={e.qualification}><strong>{e.qualification}</strong><p>{e.institution}</p><small>{e.period} · {e.status}</small></div>)}</article></Reveal>
  <Reveal delay={100}><article className="about-card"><span className="about-icon">↗</span><h3>Certifications & milestones</h3>{profile.certifications.filter(c => c.visible).map(c => <div className="plain-entry" key={c.name}><strong>{c.name}</strong><p>{c.issuer}</p></div>)}{profile.achievements.map(a => <p className="achievement-line" key={a}>✦ {a}</p>)}</article></Reveal></div>
 </section>;
}
