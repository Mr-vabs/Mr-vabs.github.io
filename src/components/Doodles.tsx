import { motion, type Variants } from "framer-motion";

/** Every doodle = a few hand-drawn strokes. They "draw themselves" when scrolled into view. */
const D: Record<string, { w: number; h: number; d: string[] }> = {
  star: { w: 100, h: 100, d: ["M50 8 L61 38 L93 40 L68 60 L77 92 L50 74 L23 92 L32 60 L7 40 L39 38 Z"] },
  sparkle: { w: 100, h: 100, d: ["M50 8 Q54 46 92 50 Q54 54 50 92 Q46 54 8 50 Q46 46 50 8 Z"] },
  spiral: { w: 100, h: 100, d: ["M50 52 c4 -6 13 -3 12 5 c-1 11 -17 13 -24 4 c-9 -13 3 -30 20 -29 c21 1 29 26 16 43 c-15 19 -47 11 -55 -13"] },
  arrow: { w: 120, h: 80, d: ["M8 62 C 28 8, 82 6, 102 48", "M102 48 L84 44", "M102 48 L100 28"] },
  underline: { w: 200, h: 20, d: ["M4 13 C 30 3, 50 18, 80 10 S 130 4, 160 12 S 190 15, 196 7"] },
  circle: { w: 200, h: 80, d: ["M182 22 C 150 2, 40 4, 16 30 C -2 54, 60 78, 120 73 C 182 68, 200 40, 168 16"] },
  cloud: { w: 120, h: 80, d: ["M30 62 C10 62 6 40 24 36 C22 14 52 8 60 26 C70 12 98 20 94 40 C112 40 114 62 94 62 Z"] },
  laptop: { w: 120, h: 90, d: ["M24 12 H96 V58 H24 Z", "M8 66 H112 L102 78 H18 Z", "M42 28 L52 36 L42 44", "M58 46 H74"] },
  server: { w: 80, h: 100, d: ["M12 10 H68 V32 H12 Z", "M12 38 H68 V60 H12 Z", "M12 66 H68 V88 H12 Z", "M22 21 h1", "M22 49 h1", "M22 77 h1", "M40 21 H58", "M40 49 H58", "M40 77 H58"] },
  gear: { w: 100, h: 100, d: ["M50 22 A28 28 0 1 1 49.9 22 Z", "M50 38 A12 12 0 1 1 49.9 38 Z", "M80 50 L92 50", "M71 71 L79 79", "M50 80 L50 92", "M29 71 L21 79", "M20 50 L8 50", "M29 29 L21 21", "M50 20 L50 8", "M71 29 L79 21"] },
  bulb: { w: 80, h: 100, d: ["M40 8 C 18 8, 10 34, 26 50 C 32 56, 32 62, 32 68 H48 C48 62, 48 56, 54 50 C 70 34, 62 8, 40 8 Z", "M32 77 H48", "M35 86 H45"] },
  rocket: { w: 80, h: 120, d: ["M40 8 C 58 24, 60 56, 52 80 H28 C20 56, 22 24, 40 8 Z", "M40 36 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0", "M28 64 L14 88 L28 80", "M52 64 L66 88 L52 80", "M34 88 Q40 114 46 88"] },
  coffee: { w: 80, h: 80, d: ["M14 28 H58 V50 C58 64 46 72 36 72 C26 72 14 64 14 50 Z", "M58 34 C74 34 74 54 58 54", "M26 20 C20 12 32 10 26 2", "M40 20 C34 12 46 10 40 2"] },
  heart: { w: 100, h: 100, d: ["M50 84 C14 58 6 32 24 20 C38 12 48 22 50 30 C52 22 62 12 76 20 C94 32 86 58 50 84 Z"] },
  code: { w: 100, h: 100, d: ["M34 30 L14 50 L34 70", "M66 30 L86 50 L66 70", "M56 24 L44 76"] },
  planet: { w: 100, h: 100, d: ["M50 30 a20 20 0 1 0 0.1 0 Z", "M10 64 C 2 50, 30 36, 60 34 C 90 32, 100 46, 88 58 C 76 70, 34 80, 10 64"] },
  plane: { w: 100, h: 80, d: ["M6 40 L94 8 L66 72 L50 50 L6 40 Z", "M94 8 L50 50"] },
  wave: { w: 400, h: 24, d: ["M2 12 C 22 0, 42 24, 62 12 S 102 0, 122 12 S 162 24, 182 12 S 222 0, 242 12 S 282 24, 302 12 S 342 0, 362 12 S 392 20, 398 12"] },
};

// (cast: framer-motion's Variants type doesn't know SVG `pathLength` in some versions)
const drawVariants = (delay: number) =>
  ({
    hide: { pathLength: 0, opacity: 0 },
    show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, delay, ease: "easeInOut" } },
  }) as unknown as Variants;

export type DoodleName = keyof typeof D;

interface Props {
  name: DoodleName;
  className?: string;
  /** colour utility, e.g. "text-coral" */
  color?: string;
  width?: number;
  delay?: number;
  stroke?: number;
  float?: boolean;
  rotate?: number;
}

export function Doodle({ name, className = "", color = "text-ink", width = 64, delay = 0, stroke = 3, float = false, rotate = 0 }: Props) {
  const { w, h, d } = D[name];
  return (
    <motion.svg
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`${color} ${float ? "animate-float" : ""} ${className}`}
      style={{ width, height: (width * h) / w, ["--r" as string]: `${rotate}deg`, rotate: float ? undefined : rotate }}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {d.map((p, i) => (
        <motion.path
          key={i}
          d={p}
          variants={drawVariants(delay + i * 0.18)}
        />
      ))}
    </motion.svg>
  );
}
