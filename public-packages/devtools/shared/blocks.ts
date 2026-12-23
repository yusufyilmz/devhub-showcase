export interface Segment {
  /** Set for a generated block. Plain segments are the project's own text. */
  id?: string;
  text: string;
}
export type Block = Required<Segment>;

const fenceLine = /^ {0,3}(`{3,}|~{3,})(.*)$/;

// Marker comments: HTML in Markdown, "#" inside a YAML header.
const comments = { html: ["<!--", " -->"], yaml: ["#", ""] } as const;

/**
 * Splits a file into generated blocks and everything else. Marker lines inside code fences are
 * examples. A block's text runs from its begin marker to its end marker, without the newline.
 */
export function parseBlocks(
  source: string,
  file: string,
  ids: readonly string[],
  syntax: keyof typeof comments = "html",
): Segment[] {
  const name = file.replaceAll(".", "\\.");
  const [open_, close] = comments[syntax];
  const exact = new RegExp(
    `^[ \\t]*${open_} mystudio:${name}:(begin|end) id=([a-z0-9-]+)${close}[ \\t]*$`,
  );
  const loose = new RegExp(`^\\s*${open_}\\s*mystudio:${name}:`);
  const fail = (problem: string) => {
    throw new Error(`${problem}. Fix the mystudio:${file} markers before regenerating.`);
  };
  const segments: Segment[] = [];
  const seen = new Set<string>();
  let text = "";
  let open: string | undefined;
  let fence: string | undefined;
  let hidden = false;

  const marker = (bare: string, line: string) => {
    const [, edge, id = ""] = exact.exec(bare) ?? [];
    if (!edge) fail(`Malformed marker "${bare.trim()}"`);
    if (!ids.includes(id)) fail(`Unknown block id "${id}"`);
    if (edge === "begin") {
      if (open) fail(`Block "${id}" starts inside "${open}"`);
      if (seen.has(id)) fail(`Duplicate block "${id}"`);
      if (text) segments.push({ text });
      seen.add(id);
      open = id;
      text = line;
    } else {
      if (open !== id) fail(`End of "${id}" does not match an open block`);
      segments.push({ id, text: text + bare });
      open = undefined;
      text = line.slice(bare.length);
    }
  };

  for (const line of source.split(/(?<=\n)/)) {
    const bare = line.replace(/\r?\n$/, "");
    const [, ticks, info = ""] = fenceLine.exec(bare) ?? [];
    if (fence) {
      if (ticks?.startsWith(fence) && !info.trim()) fence = undefined;
      else if (loose.test(bare)) hidden = true;
    } else if (ticks) {
      fence = ticks;
      hidden = false;
    } else if (loose.test(bare)) {
      marker(bare, line);
      continue;
    }
    text += line;
  }
  if (open) fail(`Block "${open}" has no end marker`);
  if (fence && hidden) fail("An unclosed code fence hides a block marker");
  if (text) segments.push({ text });
  return segments;
}

/**
 * Puts fresh blocks into an existing file. Text outside blocks stays as it is. Blocks that are no
 * longer wanted are removed, and missing ones go after the nearest earlier topic.
 */
export function mergeBlocks(segments: Segment[], blocks: Block[], ids: readonly string[]): string {
  const wanted = new Map(blocks.map((block) => [block.id, block.text]));
  const merged: Segment[] = [];
  let removed = false;
  for (const { id, text } of segments) {
    if (id && !wanted.has(id)) {
      removed = true;
      continue;
    }
    // Drop the blank lines that separated a removed block from what follows it.
    const rest: string = removed ? text.replace(/^(\r?\n)+/, "") : text;
    removed = removed && !rest;
    if (rest) merged.push({ id, text: id ? (wanted.get(id) ?? rest) : rest });
  }
  const endedWithRemoval = removed;

  for (const block of blocks) {
    if (merged.some((segment) => segment.id === block.id)) continue;
    const earlier = ids.slice(0, ids.indexOf(block.id));
    const after = merged.findLastIndex((segment) => segment.id && earlier.includes(segment.id));
    if (after >= 0) merged.splice(after + 1, 0, { text: "\n\n" }, block);
    else {
      const first = merged.findIndex((segment) => segment.id);
      merged.splice(Math.max(first, 0), 0, block, { text: "\n\n" });
    }
  }
  const output = merged.map((segment) => segment.text).join("");
  return endedWithRemoval ? output.replace(/(\r?\n)+$/, "\n") : output;
}
