/** The example query is navigation, not a reference to the symbol in the guide. */
export function withoutCatalogLookup(content: string): string {
  return content.replace(
    /^<!-- BEGIN:catalog-lookup -->[\s\S]*?^<!-- END:catalog-lookup -->\s*/m,
    "",
  );
}

export function catalogTitle(name: string, existing: string | undefined): string {
  const heading = existing?.match(/^# (.+)$/m)?.[1];
  // A default title follows the package name through a rename.
  return heading && !/^(?:@[a-z\d.-]+\/)?[a-z\d._-]+ catalog$/.test(heading)
    ? heading
    : `${name} catalog`;
}

export function catalogQuery(name: string, existing: string | undefined): string {
  return (
    existing?.match(/(?:lookup|lookup catalog) "([^"]+)"/)?.[1] ?? name.split("/").at(-1) ?? name
  );
}
