export function monthIdx(ym: string): number;
export function nowIdx(now?: Date): number;
export function monthsBetween(start: string, end: string | null, now?: Date): number;
export function humanMonths(months: number): string;
export function computeYoe(
  jobs: { start: string; end: string | null; countsTowardYoe?: boolean }[],
  cfg?: { mode?: string; since?: string; bonusMonths?: number },
  now?: Date
): { months: number; years: number; label: string; exact: string };
export function sortByOrder<T extends { order?: number }>(list: T[]): T[];
