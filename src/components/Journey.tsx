import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  buildTimeline, bulletText, splitLabel, rangeLabel, durationLabel, fmtMonth,
  type Job, type Edu, type Achievement, type TimelineItem,
} from "../lib/data";
import { Chapter } from "./Chapter";
import { CountUp } from "./CountUp";
import { ChevronIcon, PinIcon } from "./Icons";

function JobCard({ job }: { job: Job }) {
  const [open, setOpen] = useState(false);
  const bullets = job.bullets.map(bulletText);
  const FIRST = 3;
  const extra = bullets.slice(FIRST);
  const Li = ({ text }: { text: string }) => {
    const [label, rest] = splitLabel(text);
    return (
      <li className="flex gap-2 text-sm leading-relaxed text-ink/90">
        <span className="mt-0.5 shrink-0 text-coral">✦</span>
        <span>{label && <b className="font-bold">{label}: </b>}{rest}</span>
      </li>
    );
  };
  return (
    <div className="sticker p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip !border-ink !bg-sun !py-0.5 !text-xs !text-[#1f2430]">{rangeLabel(job.start, job.end)}</span>
        <span className="font-mono text-xs text-muted">{durationLabel(job.start, job.end)}</span>
        {!job.end && <span className="rounded-full bg-teal px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#10201d]">now</span>}
      </div>
      <h3 className="mt-3 font-display text-xl font-extrabold leading-tight sm:text-2xl">{job.role}</h3>
      <p className="mt-1 font-medium text-blue">
        {job.company}{job.client && <span className="text-muted"> · for {job.client}</span>}
      </p>
      {job.location && <p className="mt-0.5 flex items-center gap-1 text-xs text-muted"><PinIcon width={12} height={12} />{job.location}</p>}
      {job.summary && <p className="mt-3 text-sm italic text-muted">{job.summary}</p>}

      {job.metrics && job.metrics.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {job.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border-2 border-dashed border-ink/40 px-3 py-2">
              <div className="font-display text-2xl font-extrabold text-coral"><CountUp value={m.value} /></div>
              <div className="text-[11px] leading-tight text-muted">{m.label}</div>
            </div>
          ))}
        </div>
      )}

      <ul className="mt-4 space-y-2.5">
        {bullets.slice(0, FIRST).map((b, i) => <Li key={i} text={b} />)}
        <AnimatePresence initial={false}>
          {open && extra.map((b, i) => (
            <motion.div key={`x${i}`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <Li text={b} />
            </motion.div>
          ))}
        </AnimatePresence>
      </ul>
      {extra.length > 0 && (
        <button onClick={() => setOpen((o) => !o)} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-coral" aria-expanded={open}>
          {open ? "Show less" : `Show ${extra.length} more`}
          <ChevronIcon width={16} height={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      )}

      {job.tech && job.tech.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5 border-t-2 border-dashed border-ink/20 pt-3">
          {job.tech.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
      )}
    </div>
  );
}

function EduCard({ edu }: { edu: Edu }) {
  return (
    <div className="sticker p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip !border-ink !bg-lilac !py-0.5 !text-xs !text-[#1f2430]">{rangeLabel(edu.start, edu.end)}</span>
        {!edu.end && edu.expectedEnd && <span className="font-mono text-xs text-muted">expected {edu.expectedEnd}</span>}
      </div>
      <h3 className="mt-3 font-display text-lg font-extrabold leading-tight sm:text-xl">{edu.degree}</h3>
      <p className="mt-1 text-sm font-medium text-blue">{edu.institution}</p>
      {edu.location && <p className="mt-0.5 flex items-center gap-1 text-xs text-muted"><PinIcon width={12} height={12} />{edu.location}</p>}
      {edu.note && <p className="mt-2 text-xs italic text-muted">{edu.note}</p>}
    </div>
  );
}

function MileCard({ a }: { a: Achievement }) {
  return (
    <div className="sticker p-4">
      <span className="font-mono text-xs text-muted">{a.dateLabel ?? (a.date ? fmtMonth(a.date) : "")}</span>
      <h3 className="mt-1 font-display text-lg font-extrabold leading-tight">{a.title}</h3>
      <p className="mt-1 text-sm text-muted">{a.text}</p>
    </div>
  );
}

const nodeEmoji = (it: TimelineItem) => (it.kind === "job" ? "💼" : it.kind === "edu" ? "🎓" : it.a.emoji ?? "⭐");

export function Journey() {
  const items = useMemo(buildTimeline, []);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });

  return (
    <Chapter id="journey" k="journey" tint doodle="plane" doodleColor="text-blue">
      <div ref={ref} className="relative mt-16">
        <div className="absolute bottom-0 left-5 top-0 w-0 -translate-x-1/2 border-l-[3px] border-dashed border-ink/25 md:left-1/2" />
        <motion.div style={{ scaleY: grow }} className="absolute bottom-0 left-5 top-0 w-[3px] origin-top -translate-x-1/2 rounded bg-coral md:left-1/2" />

        <div className="space-y-12">
          {items.map((it, i) => {
            const right = i % 2 === 1;
            const live = it.kind === "job" && !it.job.end;
            return (
              <div key={it.key} className="relative pl-14 md:grid md:grid-cols-2 md:gap-20 md:pl-0">
                <motion.div
                  className="absolute left-5 top-5 z-10 -translate-x-1/2 md:left-1/2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 14 }}
                >
                  {live && <span className="absolute inset-0 animate-ping2 rounded-full bg-coral" />}
                  <span className="relative grid h-11 w-11 place-items-center rounded-full border-[3px] border-ink bg-card text-xl">{nodeEmoji(it)}</span>
                </motion.div>

                <motion.div
                  className={right ? "md:col-start-2" : "md:col-start-1"}
                  initial={{ opacity: 0, x: right ? 70 : -70, rotate: right ? 2 : -2 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                  viewport={{ once: true, margin: "-12% 0px" }}
                  transition={{ type: "spring", stiffness: 80, damping: 16 }}
                >
                  {it.kind === "job" && <JobCard job={it.job} />}
                  {it.kind === "edu" && <EduCard edu={it.edu} />}
                  {it.kind === "mile" && <MileCard a={it.a} />}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </Chapter>
  );
}
