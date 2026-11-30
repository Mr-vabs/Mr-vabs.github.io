import { useMemo, useState } from "react";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { projects } from "../data/projects";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", ...Array.from(new Set(projects.filter(p => p.visible).map(p => p.category)))];
  const visibleProjects = useMemo(() => projects.filter(p => p.visible && (filter === "All" || p.category === filter) && `${p.title} ${p.summary} ${p.stack.join(" ")}`.toLowerCase().includes(query.toLowerCase())).sort((a,b) => a.order - b.order), [filter, query]);
  return <section className="section-wrap section-block" id="projects">
    <SectionHeading kicker="SELECTED BUILDS & EXPERIMENTS" title="Things I've worked on." note="A mix of professional problem-solving and side projects. Internal work is described at a high level." />
    <div className="project-tools"><div className="filter-row">{categories.map(c => <button key={c} className={`filter-chip ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)}>{c}</button>)}</div><input aria-label="Search projects" className="project-search" placeholder="Search projects…" value={query} onChange={e => setQuery(e.target.value)} /></div>
    <div className="project-grid">{visibleProjects.map((project, i) => <Reveal key={project.id} delay={(i % 3) * 70}><article className="project-card"><div className="project-card-top"><span className="project-category">{project.category}</span><span className="project-number">/{String(project.order).padStart(2,"0")}</span></div>
      <h3>{project.title}</h3><p>{project.summary}</p>{project.details && <p className="project-details">{project.details}</p>}
      <div className="tag-cloud compact">{project.stack.map(s => <span className="tag" key={s}>{s}</span>)}</div>
      <div className="project-links">{project.repo && <a href={project.repo} target="_blank" rel="noreferrer"><FaGithub /> Source</a>}{project.live && <a href={project.live} target="_blank" rel="noreferrer"><FaArrowUpRightFromSquare /> Live project</a>}{!project.repo && !project.live && <span className="private-label">Private / internal work</span>}</div>
    </article></Reveal>)}</div>
    {visibleProjects.length === 0 && <p className="empty-state">No projects match that search. Try another keyword.</p>}
    <p className="data-hint">{/* Manage projects in <code>src/data/projects.ts</code> — add, edit, reorder, feature or hide without touching components. */}</p>
  </section>;
}
