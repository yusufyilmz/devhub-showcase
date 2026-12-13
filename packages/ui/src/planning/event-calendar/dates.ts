export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

const DAY_MS = 86_400_000;

export function parseDate(iso: string) {
  const [year = 1970, month = 1, day = 1] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function toIso(date: Date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, amount: number) {
  return new Date(date.getTime() + amount * DAY_MS);
}

/** Monday is 0. */
export function weekdayIndex(date: Date) {
  return (date.getUTCDay() + 6) % 7;
}

/** The Monday-first week that holds the date. */
export function weekOf(iso: string) {
  const anchor = parseDate(iso);
  const start = addDays(anchor, -weekdayIndex(anchor));
  return Array.from({ length: 7 }, (_, index) => toIso(addDays(start, index)));
}

/** Six Monday-first weeks around the date's month. */
export function monthCells(iso: string) {
  const anchor = parseDate(iso);
  const first = new Date(Date.UTC(anchor.getUTCFullYear(), anchor.getUTCMonth(), 1));
  const start = addDays(first, -weekdayIndex(first));
  return Array.from({ length: 42 }, (_, index) => {
    const date = addDays(start, index);
    return {
      date: toIso(date),
      day: date.getUTCDate(),
      outside: date.getUTCMonth() !== anchor.getUTCMonth(),
    };
  });
}

export function formatDate(iso: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(parseDate(iso));
}

export function longDay(iso: string, month: "short" | "long" = "long") {
  return `${formatDate(iso, { weekday: "long" })}, ${formatDate(iso, { day: "numeric", month })}`;
}

/** Heading for the visible period: a month, a week range or one day. */
export function periodTitle(view: "day" | "month" | "week", iso: string, compact = false) {
  if (view === "day") return longDay(iso, compact ? "short" : "long");
  if (view === "month") return formatDate(iso, { month: "long", year: "numeric" });
  const week = weekOf(iso);
  const start = week[0] ?? iso;
  const end = week[6] ?? iso;
  if (compact && start.slice(0, 4) === end.slice(0, 4)) {
    const dayMonth = { day: "numeric", month: "long" } as const;
    const first =
      start.slice(0, 7) === end.slice(0, 7)
        ? parseDate(start).getUTCDate()
        : formatDate(start, dayMonth);
    return `${first}–${formatDate(end, dayMonth)}`;
  }
  const last = formatDate(end, { day: "numeric", month: "long", year: "numeric" });
  return start.slice(0, 7) === end.slice(0, 7)
    ? `${parseDate(start).getUTCDate()}–${last}`
    : `${formatDate(start, { day: "numeric", month: "long" })} – ${last}`;
}
