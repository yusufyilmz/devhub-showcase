import type { PortfolioExperience } from "./types";

/** A current role comes first; otherwise, show the latest role by start date. */
export function compareExperienceDates(a: PortfolioExperience, b: PortfolioExperience) {
  const aCurrent = !a.finishedAt;
  const bCurrent = !b.finishedAt;
  if (aCurrent !== bCurrent) return aCurrent ? -1 : 1;

  const byStartDate = Date.parse(b.startedAt) - Date.parse(a.startedAt);
  if (!Number.isNaN(byStartDate) && byStartDate !== 0) return byStartDate;

  return Date.parse(b.finishedAt || b.startedAt) - Date.parse(a.finishedAt || a.startedAt);
}
