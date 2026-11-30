import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "../lib/data";
import { Doodle, type DoodleName } from "./Doodles";

/** Curvy "page edge" that separates tinted chapters from the paper background. */
export function Wave({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 h-10 w-full text-tint sm:h-14 ${flip ? "bottom-0 translate-y-[98%] rotate-180" : "top-0 -translate-y-[98%]"}`}
      fill="currentColor"
    >
      <path d="M0 60 V32 C 120 0, 240 60, 360 30 S 600 0, 720 30 S 960 60, 1080 30 S 1320 0, 1440 32 V60 Z" />
    </svg>
  );
}

interface Props {
  id: string;
  /** key inside profile.json -> chapters */
  k: string;
  tint?: boolean;
  doodle?: DoodleName;
  doodleColor?: string;
  children?: ReactNode;
}

export function Chapter({ id, k, tint = false, doodle, doodleColor = "text-coral", children }: Props) {
  const c = profile.chapters[k];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const words = c.title.split(" ");

  return (
    <section id={id} data-chapter className={`relative py-24 sm:py-32 ${tint ? "bg-tint" : ""}`}>
      {tint && <Wave />}
      <div className="mx-auto max-w-6xl px-5">
        <div ref={ref} className="relative text-center">
          {c.no && (
            <motion.div
              style={{ y }}
              aria-hidden
              className="outline-text select-none font-display text-[7.5rem] font-extrabold leading-none opacity-25 sm:text-[11rem]"
            >
              {c.no}
            </motion.div>
          )}
          <h2 className={`relative font-display text-4xl font-extrabold tracking-tight sm:text-6xl ${c.no ? "-mt-14 sm:-mt-24" : ""}`}>
            {words.map((w, i) => (
              // The observed element must NOT be clipped by its own parent, so the wrapper
              // listens for scroll and the inner span just follows via variants.
              <motion.span
                key={i}
                className="mr-[.25em] inline-block overflow-hidden align-bottom"
                initial="hide"
                whileInView="show"
                viewport={{ once: true, margin: "-10% 0px" }}
              >
                <motion.span
                  className="inline-block"
                  variants={{
                    hide: { y: "110%" },
                    show: { y: 0, transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  {w}
                </motion.span>
              </motion.span>
            ))}
          </h2>
          <motion.p
            className="hand mt-2 text-2xl text-coral sm:text-3xl"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45 }}
          >
            {c.subtitle}
          </motion.p>
          <Doodle name="underline" width={180} color="text-ink" className="mx-auto mt-1" delay={0.5} />
          {doodle && (
            <div className="pointer-events-none absolute right-0 top-2 hidden sm:block lg:right-10">
              <Doodle name={doodle} width={74} color={doodleColor} float rotate={8} delay={0.3} />
            </div>
          )}
        </div>
        {children}
      </div>
      {tint && <Wave flip />}
    </section>
  );
}
