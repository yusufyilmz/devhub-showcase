import { intlLocales, type Locale } from "./locales";

export type FormatValues = Record<string, string | number>;

/** Replaces `{name}` placeholders. Unknown placeholders stay visible so mistakes show up. */
export function format(template: string, values: FormatValues = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : match,
  );
}

/** Names of the `{name}` placeholders in a message. */
export function placeholderNames(template: string): string[] {
  return [...new Set([...template.matchAll(/\{(\w+)\}/g)].map((match) => match[1] ?? ""))].sort();
}

export type PluralForms = { other: string } & Record<string, string>;

/** Chooses the plural form with Intl.PluralRules; falls back to `other`. */
export function plural(
  locale: Locale,
  count: number,
  forms: PluralForms,
  values: FormatValues = {},
): string {
  const category = new Intl.PluralRules(intlLocales[locale]).select(count);
  const template = forms[category] ?? forms.other;
  return format(template, { count, ...values });
}

export function formatNumber(
  locale: Locale,
  value: number,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(intlLocales[locale], options).format(value);
}

export function formatCurrency(locale: Locale, amount: number, currency: string): string {
  return formatNumber(locale, amount, { currency, style: "currency" });
}

export function formatDate(
  locale: Locale,
  value: Date | number,
  options?: Intl.DateTimeFormatOptions,
): string {
  return new Intl.DateTimeFormat(intlLocales[locale], options).format(value);
}
