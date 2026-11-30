// Plain JS on purpose: used by BOTH the website (via Vite) and scripts/manage.mjs (via Node).

/** "2024-04" -> absolute month number */
export const monthIdx = (ym) => {
  const [y, m] = String(ym).split("-").map(Number);
  return y * 12 + (m - 1);
};

export const nowIdx = (now = new Date()) => now.getFullYear() * 12 + now.getMonth();

/** Inclusive number of calendar months between two "YYYY-MM" values (end null = today). */
export const monthsBetween = (start, end, now = new Date()) =>
  Math.max(0, (end ? monthIdx(end) : nowIdx(now)) - monthIdx(start) + 1);

/** 38 -> "3 yrs 2 mos" */
export const humanMonths = (months) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m || !y) parts.push(`${m} mo${m === 1 ? "" : "s"}`);
  return parts.join(" ");
};

/**
 * Total years of experience, calculated from experience.json (or a start month).
 * Overlapping jobs are never double-counted; gaps between jobs are not counted.
 */
export function computeYoe(jobs, cfg = {}, now = new Date()) {
  const today = nowIdx(now);
  let months = 0;
  if (cfg.mode === "since" && cfg.since) {
    months = today - monthIdx(cfg.since) + 1;
  } else {
    const seen = new Set();
    for (const j of jobs) {
      if (j.countsTowardYoe === false || !j.start) continue;
      const end = j.end ? monthIdx(j.end) : today;
      for (let i = monthIdx(j.start); i <= end; i++) seen.add(i);
    }
    months = seen.size;
  }
  months = Math.max(0, months + (cfg.bonusMonths || 0));
  const years = Math.floor(months / 12);
  const rem = months % 12;
  return {
    months,
    years,
    label: years < 1 ? "<1" : `${years}${rem > 0 ? "+" : ""}`,
    exact: humanMonths(months),
  };
}

/** Lower `order` first; items without a number keep their file position, after the numbered ones. */
export function sortByOrder(list) {
  return list
    .map((item, i) => ({ item, i }))
    .sort((a, b) => {
      const ao = typeof a.item.order === "number" ? a.item.order : Infinity;
      const bo = typeof b.item.order === "number" ? b.item.order : Infinity;
      return ao === bo ? a.i - b.i : ao - bo;
    })
    .map((x) => x.item);
}
