// Match one field and its delimiter at a time, including quoted commas and newlines.
function* csvRows(content: string) {
  const field = /(?:"((?:[^"]|"")*)"|([^",\r\n]*))([,\r\n]|$)/y;
  let row: string[] = [];
  const csv = content.replaceAll("\r\n", "\n");
  while (field.lastIndex < csv.length) {
    const match = field.exec(csv);
    if (!match) throw new SyntaxError("Invalid UI migration register CSV");
    row.push(match[1]?.replaceAll('""', '"') ?? match[2] ?? "");
    if (match[3] !== ",") {
      yield row;
      row = [];
    }
  }
}

export function readMigrationRegister(csv: string) {
  const rows = csvRows(csv);
  const columns = rows.next().value;
  if (!columns?.includes("story_ids")) throw new SyntaxError("Missing Storybook register columns");
  return Array.from(rows, (row) =>
    Object.fromEntries(columns.map((column, index) => [column, row[index] ?? ""])),
  ).filter((row) => row.record === "family");
}

export function registerList(value: string) {
  return value ? value.split(" | ") : [];
}

type StorybookVariant = { nodeId: string; storyId: string; cell?: string };

export function storybookVariants(value: string): StorybookVariant[] {
  return value ? JSON.parse(value) : [];
}
