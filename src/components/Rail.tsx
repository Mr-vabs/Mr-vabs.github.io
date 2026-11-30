import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

export interface RailItem { id: string; label: string }

export function Rail({ items, active }: { items: RailItem[]; active: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const current = items.find((i) => i.id === active);
  return (
    <>
      <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 z-[60] h-1.5 origin-left bg-coral" />

      <nav aria-label="Chapters" className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-4 md:flex">
        {items.map((it) => (
          <a key={it.id} href={`#${it.id}`} aria-label={it.label} className="group relative flex items-center justify-end">
            <span className="sticker pointer-events-none absolute right-7 whitespace-nowrap !shadow-none px-3 py-1 text-xs font-bold opacity-0 transition-opacity group-hover:opacity-100">{it.label}</span>
            <span className={`block rounded-full border-2 border-ink transition-all ${active === it.id ? "h-4 w-4 bg-coral" : "h-3 w-3 bg-card"}`} />
          </a>
        ))}
      </nav>

      <div className="pointer-events-none fixed bottom-4 left-4 z-50 md:hidden">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.2 }} className="sticker !shadow-none px-3 py-1.5 text-xs font-bold">
            {current?.label}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
