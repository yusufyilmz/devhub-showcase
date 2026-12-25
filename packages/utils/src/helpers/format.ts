const istanbul = { timeZone: "Europe/Istanbul" as const };

export type FormatLocale = "en" | "tr";

function localeTag(locale: FormatLocale) {
  return locale === "tr" ? "tr-TR" : "en-GB";
}

/** Money and time formatting for English and Turkish */
export function formatMoney(kurus: number, locale: FormatLocale = "en") {
  const money = new Intl.NumberFormat(localeTag(locale), {
    maximumFractionDigits: 2,
  });
  return `${money.format(kurus / 100)} TL`;
}

export function formatTime(value: string, locale: FormatLocale = "en") {
  const time = new Intl.DateTimeFormat(localeTag(locale), {
    dateStyle: "medium",
    timeStyle: "short",
    ...istanbul,
  });
  return time.format(new Date(value));
}
