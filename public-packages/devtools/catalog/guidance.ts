/** The example query is navigation, not a reference to the symbol in the guide. */
export function withoutCatalogLookup(content: string): string {
  return content.replace(
    /^<!-- BEGIN:catalog-lookup -->[\s\S]*?^<!-- END:catalog-lookup -->\s*/m,
    "",
  );
}

/** Recover authored guidance from both current catalogs and the old table layout. */
export function packageGuidance(existing: string | undefined): string {
  if (!existing) return "";
  let body = withoutCatalogLookup(existing.replace(/\r\n/g, "\n")).replace(
    /^<!-- Generated[\s\S]*?-->\n+/,
    "",
  );
  const generated = [...body.matchAll(/^## Generated package reference[ \t]*$/gm)].at(-1)?.index;
  if (generated !== undefined) body = body.slice(0, generated);
  body = body.replace(/^# .+\n+/, "");
  body = body.replace(/^> \*\*AI lookup guide:\*\*[^\n]*\n+/, "");
  body = body.replace(/^Workspace package `[^`]+`\.\n+/, "");
  return body.trim();
}

export function catalogTitle(name: string, existing: string | undefined): string {
  const heading = existing?.match(/^# (.+)$/m)?.[1];
  if (existing?.startsWith("<!-- Generated") && heading && /^@[^/\s]+\/\S+ catalog$/.test(heading))
    return `${name} catalog`;
  return heading && heading !== "Generated package reference" ? heading : `${name} catalog`;
}

export function catalogQuery(name: string, existing: string | undefined): string {
  return (
    existing?.match(/(?:lookup|lookup catalog) "([^"]+)"/)?.[1] ?? name.split("/").at(-1) ?? name
  );
}

/** Recover legacy prose once. Generated lookup examples must never become guide inputs. */
export function migrateCatalog(name: string, previous: string): string | undefined {
  if (!previous.startsWith("<!-- Generated")) return previous;
  if (previous.includes("<!-- BEGIN:catalog-lookup -->")) return;
  const body = packageGuidance(previous);
  if (!body) return;
  const query = JSON.stringify(catalogQuery(name, previous));
  return `---\nquery: ${query}\n---\n\n# ${catalogTitle(name, previous)}\n\n${body}\n`;
}
