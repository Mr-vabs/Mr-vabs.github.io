import { profile } from "../data/profile";

function toMonthIndex(date: Date): number {
  return date.getFullYear() * 12 + date.getMonth();
}

export function getTotalExperience(asOf = new Date()): { years: number; months: number; label: string } {
  const ranges = profile.experience
    .map((job) => {
      const start = new Date(`${job.startDate}T00:00:00`);
      const end = job.current || !job.endDate ? asOf : new Date(`${job.endDate}T00:00:00`);
      return {
        startIdx: toMonthIndex(start),
        endIdx: toMonthIndex(end),
      };
    })
    .filter((r) => r.endIdx >= r.startIdx)
    .sort((a, b) => a.startIdx - b.startIdx);

  // Merge overlapping or contiguous calendar months
  const merged: Array<{ startIdx: number; endIdx: number }> = [];
  for (const range of ranges) {
    const last = merged[merged.length - 1];
    if (!last || range.startIdx > last.endIdx + 1) {
      merged.push({ ...range });
    } else {
      last.endIdx = Math.max(last.endIdx, range.endIdx);
    }
  }

  // Inclusive count: Nov 2022 -> Jan 2024 = 15 mos; Apr 2024 -> Nov 2026 = 32 mos; Total = 47 mos (3 yrs 11 mos)
  const totalMonths = merged.reduce((sum, r) => sum + (r.endIdx - r.startIdx + 1), 0);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  return {
    years,
    months,
    label: `${years} years${months ? ` ${months} months` : ""}`,
  };
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(`${date}T00:00:00`));
}
