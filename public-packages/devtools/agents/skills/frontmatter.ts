import { isMap, parseDocument } from "yaml";

/** Include the YAML's last newline for block scalar chomping. Keep the closing fence verbatim. */
export function parseHeader(content: string) {
  const match = /^---(\r?\n)([\s\S]*?)^---(?:\r?\n|$)/m.exec(content);
  if (match?.index !== 0 || !match[1])
    return { error: "Start the file with a YAML mapping between --- lines.", line: 1 };
  const yaml = match[2] ?? "";
  const document = parseDocument(yaml, { prettyErrors: false });
  const error = document.errors[0];
  if (error || !isMap(document.contents))
    return {
      error: "Correct the YAML mapping and remove duplicate keys.",
      line: 1 + yaml.slice(0, error?.pos[0] ?? 0).split("\n").length,
    };
  try {
    const fields: Map<unknown, unknown> = document.toJS({ mapAsMap: true });
    const start = 3 + match[1].length;
    return {
      bodyStart: match[0].length,
      document,
      end: start + yaml.length,
      fields,
      newline: match[1],
      start,
    };
  } catch {
    return { error: "Remove invalid or excessive YAML aliases.", line: 2 };
  }
}
export type Header = Extract<ReturnType<typeof parseHeader>, { fields: Map<unknown, unknown> }>;
