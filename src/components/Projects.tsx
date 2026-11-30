import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile, projects, type Project } from "../lib/data";
import { Chapter } from "./Chapter";
import { ExternalIcon, GithubIcon, StarIcon, ChevronIcon } from "./Icons";

function Card({ p, n }: { p: Project; n: number }) {
  const [why, setWhy] = useState(false);
  const noLinks = !p.repo && !p.live;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85 }}
      whileHover={{ rotate: n % 2 ? 0.8 : -0.8 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className="sticker sticker-hover relative flex flex-col p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-muted">#{String(n).padStart(2, "0")}</span>
        <div className="flex items-center gap-1.5">
          {p.featured && <span className="inline-flex items-center gap-1 rounded-full bg-sun px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1f2430]"><StarIcon width={10} height={10} />featured</span>}
          {p.category && <span className="rounded-full border-2 border-ink/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">{p.category}</span>}
        </div>
      </div>
      <h3 className="font-display text-xl font-extrabold leading-tight">{p.title}</h3>
      <p className="mt-2 flex-grow text-sm leading-relaxed text-ink/85">{p.summary}</p>

      {p.tags && p.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
      )}

      {p.why && (
        <div className="mt-3">
          <button onClick={() => setWhy((w) => !w)} className="inline-flex items-center gap-1 text-xs font-bold text-coral" aria-expanded={why}>
            💡 Why I built this
            <ChevronIcon width={14} height={14} className={`transition-transform ${why ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence initial={false}>
            {why && (
              <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pt-2 text-xs italic leading-relaxed text-muted">
                {p.why}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-ink/20 pt-3">
        {p.live && (
          <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3 py-1.5 text-xs font-bold text-white dark:text-[#14182a]">
            <ExternalIcon width={14} height={14} /> Live
          </a>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 text-xs font-bold">
            <GithubIcon width={14} height={14} /> Code
          </a>
        )}
        {noLinks && <span className="text-xs font-medium text-muted">{p.badge ?? "Private / not public"}</span>}
        {!noLinks && p.badge && <span className="text-xs font-medium text-muted">{p.badge}</span>}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const cats = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean) as string[]))], []);
  const [cat, setCat] = useState("All");
  const [all, setAll] = useState(false);
  const filtered = projects.filter((p) => cat === "All" || p.category === cat);
  const limit = profile.settings.projectsInitial;
  const shown = all || limit <= 0 ? filtered : filtered.slice(0, limit);
  const count = (c: string) => (c === "All" ? projects.length : projects.filter((p) => p.category === c).length);

  return (
    <Chapter id="builds" k="builds" doodle="bulb" doodleColor="text-sun">
      <div className="mt-14 flex flex-wrap justify-center gap-2.5">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => { setCat(c); setAll(false); }}
            className={`chip transition-all ${cat === c ? "!border-ink !bg-coral !text-white dark:!text-[#14182a] -rotate-2 scale-105" : "hover:-rotate-2"}`}
          >
            {c} <span className="ml-1.5 font-mono text-xs opacity-70">{count(c)}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => <Card key={p.id} p={p} n={i + 1} />)}
        </AnimatePresence>
      </motion.div>

      {filtered.length > shown.length && (
        <div className="mt-10 text-center">
          <button onClick={() => setAll(true)} className="btn btn-ghost">Show all {filtered.length} projects ↓</button>
        </div>
      )}
      {all && limit > 0 && filtered.length > limit && (
        <div className="mt-10 text-center">
          <button onClick={() => { setAll(false); document.getElementById("builds")?.scrollIntoView({ behavior: "smooth" }); }} className="btn btn-ghost">Show fewer ↑</button>
        </div>
      )}
    </Chapter>
  );
}
