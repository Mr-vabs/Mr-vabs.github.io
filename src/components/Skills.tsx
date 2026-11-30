import { motion } from "framer-motion";
import { skillGroups } from "../lib/data";
import { Chapter } from "./Chapter";

export function Skills() {
  return (
    <Chapter id="toolbox" k="toolbox" doodle="gear" doodleColor="text-lilac">
      <div className="mt-16 grid gap-7 md:grid-cols-2">
        {skillGroups.map((g, gi) => (
          <motion.div
            key={g.title}
            className="sticker p-6"
            initial={{ opacity: 0, y: 50, rotate: gi % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: gi % 2 ? 0.6 : -0.6 }}
            whileHover={{ rotate: 0, y: -4 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ type: "spring", stiffness: 110, damping: 16, delay: (gi % 2) * 0.12 }}
          >
            <h3 className="mb-4 flex items-center gap-3 font-display text-xl font-extrabold sm:text-2xl">
              <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-sun text-xl">{g.emoji ?? "✨"}</span>
              {g.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s, i) => (
                <motion.span
                  key={s.name}
                  className={`chip ${s.top ? "chip-top" : ""}`}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ rotate: i % 2 ? 4 : -4, scale: 1.08 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 + i * 0.05 }}
                >
                  {s.name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <p className="hand mt-8 text-center text-2xl text-muted">
        <span className="chip chip-top mr-2 align-middle !text-xs">yellow</span>= the things I'm happiest doing all day
      </p>
    </Chapter>
  );
}
