import { profile } from "../data/profile";

export function getTotalExperience(asOf = new Date()): { years: number; months: number; label: string } {
  const ranges = profile.experience.map((job) => ({
    start: new Date(job.startDate),
    end: job.current || !job.endDate ? asOf : new Date(job.endDate),
  })).sort((a, b) => a.start.getTime() - b.start.getTime());

  let totalDays = 0;
  let activeEnd: Date | null = null;
  for (const range of ranges) {
    const start = activeEnd && range.start <= activeEnd ? activeEnd : range.start;
    if (range.end > start) totalDays += (range.end.getTime() - start.getTime()) / 86400000;
    if (!activeEnd || range.end > activeEnd) activeEnd = range.end;
  }
  const totalMonths = Math.max(0, Math.floor(totalDays / 30.4375));
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  return { years, months, label: `${years}+ years${months ? ` ${months} months` : ""}` };
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(`${date}T00:00:00`));
}
