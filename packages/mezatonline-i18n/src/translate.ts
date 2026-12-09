import type { Locale } from "./locale";
import { getMessages, type Messages } from "./messages";

export type MessageParams = Record<string, string | number>;

function format(template: string, params?: MessageParams) {
  if (!params) return template;
  return Object.entries(params).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

type Leaf = string | { [key: string]: Leaf };

function resolve(messages: Messages, path: string): string {
  const parts = path.split(".");
  let node: Leaf = messages as unknown as Leaf;
  for (const part of parts) {
    if (typeof node !== "object" || node === null) return path;
    const next = node[part];
    if (next === undefined) return path;
    node = next;
  }
  return typeof node === "string" ? node : path;
}

export function createTranslator(locale: Locale) {
  const messages = getMessages(locale);
  return (path: string, params?: MessageParams) => format(resolve(messages, path), params);
}
