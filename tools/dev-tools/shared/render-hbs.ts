/** Renders the `{{name}}`, `{{{name}}}`, and `{{#if name}}` forms used by the CLI templates. */
export function renderHbs(template: string, data: Record<string, string>): string {
  const blocks = template.replace(
    /\{\{#if ([A-Za-z0-9_]+)\}\}([\s\S]*?)\{\{\/if\}\}/g,
    (_match, key: string, body: string) => (data[key] ? body : ""),
  );
  return blocks.replace(
    /\{\{\{([A-Za-z0-9_]+)\}\}\}|\{\{([A-Za-z0-9_]+)\}\}/g,
    (_match, raw: string | undefined, plain: string | undefined) => data[raw ?? plain ?? ""] ?? "",
  );
}
