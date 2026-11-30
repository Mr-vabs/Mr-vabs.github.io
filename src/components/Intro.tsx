import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Opening "storybook" curtain — shown once per browser session, tap to skip. */
export function Intro({ lines, onDone }: { lines: string[]; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (leaving) return;
    const t = window.setTimeout(() => (i < lines.length - 1 ? setI(i + 1) : setLeaving(true)), i === 0 ? 1200 : 1300);
    return () => window.clearTimeout(t);
  }, [i, leaving, lines.length]);

  return (
    <motion.div
      className="intro-curtain fixed inset-0 z-[100] flex h-[100dvh] min-h-[100svh] w-full max-w-[100vw] cursor-pointer items-center justify-center overflow-hidden bg-ink px-5 text-center text-bg sm:px-8"
      initial={{ y: 0 }}
      animate={{ y: leaving ? "-110dvh" : 0 }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => leaving && onDone()}
      onClick={() => setLeaving(true)}
      role="button"
      aria-label="Skip intro"
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={i}
          className="intro-curtain-copy hand mx-auto w-full max-w-[min(88vw,52rem)] break-words text-[clamp(2rem,8vw,4rem)] leading-[1.08] sm:text-6xl"
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
          transition={{ duration: 0.45 }}
        >
          {lines[i]}
        </motion.p>
      </AnimatePresence>
      <span className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-0 right-0 font-mono text-xs opacity-60">tap to skip</span>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 left-0 h-8 w-full max-w-full translate-y-[98%] rotate-180 text-ink sm:h-14" fill="currentColor">
        <path d="M0 60 V32 C 120 0, 240 60, 360 30 S 600 0, 720 30 S 960 60, 1080 30 S 1320 0, 1440 32 V60 Z" />
      </svg>
    </motion.div>
  );
}
