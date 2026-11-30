import { skillGroups } from "../data/skills";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return <section className="section-wrap section-block" id="skills">
    <SectionHeading kicker="MY TOOLKIT" title="A practical mix of skills." note="Grouped by the kind of work they help me get done. Edit src/data/skills.ts to maintain this list." />
    <div className="skill-grid">{skillGroups.map((group, i) => <Reveal key={group.group} delay={i * 80}><article className="skill-card"><span className="skill-index">0{i + 1} / TOOLKIT</span><h3>{group.group}</h3><div className="tag-cloud">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article></Reveal>)}</div>
  </section>;
}
