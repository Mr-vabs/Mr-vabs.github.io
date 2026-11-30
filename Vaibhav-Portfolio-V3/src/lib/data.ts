import profileRaw from "../data/profile.json";
import experienceRaw from "../data/experience.json";
import educationRaw from "../data/education.json";
import skillsRaw from "../data/skills.json";
import projectsRaw from "../data/projects.json";
import achievementsRaw from "../data/achievements.json";
import { computeYoe, sortByOrder, monthsBetween, humanMonths } from "./shared.js";

/* ───────── types (what each JSON file is allowed to contain) ───────── */
export type Bullet = string | { text: string; resume?: boolean };
export interface Metric { value: string; label: string }
export interface Job {
  id: string; role: string; company: string; client?: string; location?: string;
  start: string; end: string | null; summary?: string; tech?: string[]; metrics?: Metric[];
  bullets: Bullet[]; hidden?: boolean; countsTowardYoe?: boolean;
}
export interface Edu {
  id: string; degree: string; institution: string; location?: string;
  start: string; end: string | null; expectedEnd?: string; note?: string; hidden?: boolean;
}
export type SkillItem = string | { name: string; top?: boolean; hidden?: boolean; resume?: boolean };
export interface SkillGroup { title: string; emoji?: string; items: SkillItem[]; hidden?: boolean }
export interface Project {
  id: string; title: string; summary: string; why?: string; repo?: string; live?: string;
  category?: string; tags?: string[]; order?: number; featured?: boolean; hidden?: boolean;
  badge?: string; resume?: boolean;
}
export interface Achievement {
  id: string; emoji?: string; title: string; text: string; date?: string; dateLabel?: string;
  onTimeline?: boolean; hidden?: boolean; resume?: boolean;
}
export interface Profile {
  name: string; firstName: string; lastName: string; avatar: string; location: string; website: string; languages: string[];
  roles: string[]; tagline: string; bio: string;
  openToWork: { enabled: boolean; badge: string; note?: string };
  social: { github?: string; linkedin?: string };
  contact: { email?: string; phone?: string; showEmailOnSite?: boolean; showPhoneOnSite?: boolean };
  yoe: { mode?: string; since?: string; bonusMonths?: number };
  settings: { journeyOrder: "newest-first" | "oldest-first"; projectsInitial: number; showIntro: boolean };
  intro: string[];
  chapters: Record<string, { no?: string; title: string; subtitle: string }>;
  resume: { fileName: string; title: string; summary: string };
}

/* ───────── raw data ───────── */
export const profile = profileRaw as unknown as Profile;
const jobsAll = experienceRaw as unknown as Job[];
const eduAll = educationRaw as unknown as Edu[];
const skillsAll = skillsRaw as unknown as SkillGroup[];
const projectsAll = projectsRaw as unknown as Project[];
const achievementsAll = achievementsRaw as unknown as Achievement[];

/* ───────── derived (visible-only) ───────── */
export const jobs = jobsAll.filter((j) => !j.hidden);
export const education = eduAll.filter((e) => !e.hidden);
export const achievements = achievementsAll.filter((a) => !a.hidden);
export const projects = sortByOrder(projectsAll.filter((p) => !p.hidden));
export const skillGroups = skillsAll
  .filter((g) => !g.hidden)
  .map((g) => ({ ...g, items: g.items.map(normSkill).filter((s) => !s.hidden) }));

export function normSkill(s: SkillItem) {
  return typeof s === "string" ? { name: s, top: false, hidden: false, resume: true } : { top: false, hidden: false, resume: true, ...s };
}

/* ───────── auto-updating numbers ───────── */
// Uses ALL jobs (even hidden ones) so hiding a card never lowers your experience.
export const yoe = computeYoe(jobsAll, profile.yoe);
const companies = new Set(jobs.map((j) => j.company)).size;

export function fill(text: string): string {
  return text
    .replace(/\{\{yoeYears\}\}/g, String(yoe.years))
    .replace(/\{\{yoeExact\}\}/g, yoe.exact)
    .replace(/\{\{yoe\}\}/g, yoe.label)
    .replace(/\{\{projects\}\}/g, String(projects.length))
    .replace(/\{\{companies\}\}/g, String(companies));
}

export const stats = {
  years: yoe.years,
  yearsPlus: yoe.label.endsWith("+"),
  projects: projects.length,
  companies,
};

/* ───────── date helpers ───────── */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const fmtMonth = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};
export const rangeLabel = (start: string, end: string | null) =>
  `${fmtMonth(start)} – ${end ? fmtMonth(end) : "Present"}`;
export const durationLabel = (start: string, end: string | null) => humanMonths(monthsBetween(start, end));
export const bulletText = (b: Bullet) => (typeof b === "string" ? b : b.text);
export const bulletOnResume = (b: Bullet) => (typeof b === "string" ? true : b.resume !== false);

/** "Cost Optimization: Proactively audited…" -> ["Cost Optimization", "Proactively audited…"] */
export function splitLabel(text: string): [string | null, string] {
  const i = text.indexOf(": ");
  return i > 0 && i <= 32 ? [text.slice(0, i), text.slice(i + 2)] : [null, text];
}

/* ───────── timeline (jobs + education + dated milestones, merged) ───────── */
export type TimelineItem =
  | { kind: "job"; key: string; sort: number; job: Job }
  | { kind: "edu"; key: string; sort: number; edu: Edu }
  | { kind: "mile"; key: string; sort: number; a: Achievement };

export function buildTimeline(): TimelineItem[] {
  const idx = (ym: string) => { const [y, m] = ym.split("-").map(Number); return y * 12 + m; };
  const items: TimelineItem[] = [
    ...jobs.map((job) => ({ kind: "job" as const, key: job.id, sort: idx(job.start), job })),
    ...education.map((edu) => ({ kind: "edu" as const, key: edu.id, sort: idx(edu.start), edu })),
    ...achievements.filter((a) => a.onTimeline && a.date).map((a) => ({ kind: "mile" as const, key: a.id, sort: idx(a.date!), a })),
  ];
  items.sort((a, b) => a.sort - b.sort);
  return profile.settings.journeyOrder === "oldest-first" ? items : items.reverse();
}
