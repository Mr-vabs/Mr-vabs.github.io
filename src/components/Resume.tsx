import { profile } from "../data/profile";
import { formatDate, getTotalExperience } from "../lib/experience";
import { FaPrint, FaXmark } from "react-icons/fa6";

export function Resume({ onClose }: { onClose: () => void }) {
 const total = getTotalExperience();
 return <div className="resume-overlay" role="dialog" aria-modal="true" aria-label="Resume preview">
  <div className="resume-toolbar no-print"><span>Live resume preview <small>Generated from your profile data</small></span><div><button className="button button-primary" onClick={() => window.print()}><FaPrint /> Print / Save PDF</button><button className="icon-button" onClick={onClose} aria-label="Close resume"><FaXmark /></button></div></div>
  <article id="resume-print" className="resume-paper">
   <header className="resume-header"><div><h1>{profile.name}</h1><p>{profile.headline}</p></div><div className="resume-contact">{profile.location}<br/>{profile.email} · {profile.phone}<br/><a href={profile.socials.linkedin}>{profile.socials.linkedin}</a><br/><a href={profile.socials.github}>{profile.socials.github}</a></div></header>
   <section><h2>Professional Summary</h2><p>{profile.summary}</p><p><strong>{total.label}</strong> across the experience entries listed below.</p></section>
   <section><h2>Professional Experience</h2>{profile.experience.map(job => <div className="resume-job" key={job.company}><div className="resume-job-title"><strong>{job.role} · {job.company}</strong><span>{formatDate(job.startDate)} – {job.current ? "Present" : formatDate(job.endDate!)}</span></div><p className="resume-sub">{job.client ? `Client: ${job.client} · ` : ""}{job.location}</p><ul>{job.highlights.map(h => <li key={h}>{h}</li>)}</ul></div>)}</section>
   <section><h2>Skills</h2><p>{profile.skillsForResume}</p></section>
   <section><h2>Education</h2>{profile.education.map(e => <p key={e.qualification}><strong>{e.qualification}</strong> — {e.institution} ({e.period}; {e.status})</p>)}</section>
   <section><h2>Certifications & Achievements</h2><ul>{profile.certifications.filter(c => c.visible).map(c => <li key={c.name}>{c.name} — {c.issuer}</li>)}{profile.achievements.map(a => <li key={a}>{a}</li>)}</ul></section>
  </article>
 </div>;
}
