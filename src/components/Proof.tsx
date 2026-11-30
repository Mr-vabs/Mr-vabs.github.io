import { motion } from "framer-motion";
import { achievements, profile, yoe } from "../lib/data";
import { Chapter } from "./Chapter";
import { Doodle } from "./Doodles";
import { ResumeButton } from "./ResumeButton";

const NOTE_COLORS = ["--sun", "--teal", "--lilac", "--coral"];

export function Proof() {
  return (
    <Chapter id="proof" k="proof" tint doodle="star" doodleColor="text-coral">
      <div className="mt-16 grid gap-8 sm:grid-cols-2">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            className="relative border-2 border-ink p-6 pt-8 text-[#1f2430]"
            style={{ background: `rgb(var(${NOTE_COLORS[i % NOTE_COLORS.length]}))`, boxShadow: "4px 6px 0 rgb(var(--ink) / .85)", borderRadius: 6 }}
            initial={{ opacity: 0, y: 60, rotate: i % 2 ? 4 : -4 }}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }}
            whileHover={{ rotate: 0, scale: 1.03, zIndex: 5 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ type: "spring", stiffness: 120, damping: 14, delay: (i % 2) * 0.1 }}
          >
            <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-white/70 shadow-sm" />
            <div className="text-4xl">{a.emoji ?? "⭐"}</div>
            <h3 className="mt-2 font-display text-xl font-extrabold leading-tight">{a.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed">{a.text}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <span className="hand text-2xl text-muted">I speak</span>
        {profile.languages.map((l) => <span key={l} className="chip">{l}</span>)}
      </div>

      <motion.div
        className="sticker relative mx-auto mt-16 max-w-2xl p-8 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 120, damping: 15 }}
      >
        <Doodle name="heart" width={40} color="text-coral" float rotate={-10} className="absolute -left-4 -top-5" />
        <h3 className="font-display text-2xl font-extrabold sm:text-3xl">Take the story with you</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          The PDF is written fresh each time you click — so it always shows my latest roles, skills and {yoe.exact} of experience.
        </p>
        <div className="mt-5"><ResumeButton /></div>
      </motion.div>
    </Chapter>
  );
}
