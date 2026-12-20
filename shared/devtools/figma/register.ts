import { registerRows } from "../shared/register-rows.ts";

export function mappings(csv: string) {
  const rows = registerRows(csv.replaceAll("\r\n", "\n"));
  const header = rows.next().value;
  const keys = ["export", "source", "stories", "tests", "css", "code_connect"];
  if (!header || !["record", "figma_nodes", ...keys].every((key) => header.includes(key))) {
    throw new Error("Missing columns in Figma family register.");
  }
  const kind = header.indexOf("record");
  const master = header.indexOf("figma_nodes");
  const columns = keys.map((key) => [key, header.indexOf(key)] as const);
  const result = new Map<string, Record<string, string>>();
  for (const row of rows) {
    if (row[kind] !== "family") continue;
    const id = row[master];
    if (!id || result.has(id)) throw new Error("Missing or repeated Figma master ID in register.");
    result.set(id, Object.fromEntries(columns.map(([key, index]) => [key, row[index] ?? ""])));
  }
  return result;
}
