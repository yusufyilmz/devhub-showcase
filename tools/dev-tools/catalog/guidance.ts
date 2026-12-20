/** Package-specific catalog prose, without the shared lookup guide or generated tables. */
export function packageGuidance(existing: string | undefined): string {
  if (!existing) return "";
  let body = existing.replace(/\r\n/g, "\n").replace(/^<!-- Generated[\s\S]*?-->\n+/, "");
  const generated = [...body.matchAll(/^## Generated package reference[ \t]*$/gm)].at(-1)?.index;
  if (generated !== undefined) body = body.slice(0, generated);
  body = body.replace(/^# .+\n+/, "");
  body = body.replace(/^> \*\*AI lookup guide:\*\*[^\n]*\n+/, "");
  body = body.replace(/^Workspace package `[^`]+`\.\n+/, "");
  return body.trim();
}

export function catalogTitle(name: string, existing: string | undefined): string {
  const heading = existing?.match(/^# (.+)$/m)?.[1];
  return heading && heading !== "Generated package reference" ? heading : `${name} catalog`;
}

export function catalogQuery(name: string, existing: string | undefined): string {
  return (
    existing?.match(/(?:cli:lookup|lookup catalog) "([^"]+)"/)?.[1] ??
    name.split("/").at(-1) ??
    name
  );
}
