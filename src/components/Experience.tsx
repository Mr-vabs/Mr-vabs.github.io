import { profile } from "../data/profile";
import { formatDate } from "../lib/experience";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return <section className="section-wrap section-block" id="experience">
    <SectionHeading kicker="THE JOURNEY SO FAR" title="Experience, in chapters." note="A timeline of the teams, systems and problems I've worked with." />
    <div className="timeline">{profile.experience.map((job, index) => <Reveal key={job.company} delay={index * 100}>
      <article className="timeline-item"><span className="timeline-node">{String(index + 1).padStart(2, "0")}</span>
        <div className="timeline-card"><div className="timeline-meta"><span>{formatDate(job.startDate)} — {job.current ? "Present" : formatDate(job.endDate!)}</span><span className="pill">{job.current ? "Current role" : "Previous role"}</span></div>
          <h3>{job.role}</h3><p className="company-line">{job.company}{job.client ? ` · Client: ${job.client}` : ""} <span>— {job.location}</span></p>
          <ul className="highlight-list">{job.highlights.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
      </article>
    </Reveal>)}</div>
  </section>;
}
