import { isDeepStrictEqual } from "node:util";

import { registerRows } from "../shared/register-rows.ts";
import { record } from "./api.ts";

type Fields = Record<string, unknown>;
type Family = { name: string; layers: Map<string, Fields> };
export type Library = Map<string, Family>;
type Change = { id: string; status: "added" | "modified" | "removed" };
type LayerChange = Change & { fields: string[]; values?: Fields };
type FamilyChange = Change & {
  name: string;
  url: string;
  code: Record<string, string> | null;
  layers: LayerChange[];
};

export function mappings(csv: string) {
  const rows = registerRows(csv.replaceAll("\r\n", "\n"));
  const header = rows.next().value;
  const keys = ["export", "source", "stories", "tests", "css", "code_connect"];
  if (!header || !["record", "figma_nodes", ...keys].every((key) => header.includes(key))) {
    throw new Error("Missing columns in Figma family register.");
  }
  const result = new Map<string, Record<string, string>>();
  for (const row of rows) {
    if (row[header.indexOf("record")] !== "family") continue;
    const id = row[header.indexOf("figma_nodes")];
    if (!id || result.has(id)) throw new Error("Missing or repeated Figma master ID in register.");
    result.set(id, Object.fromEntries(keys.map((key) => [key, row[header.indexOf(key)] ?? ""])));
  }
  return result;
}

function layer(raw: unknown) {
  const node = record(raw);
  const { id, type, name, children } = node;
  if (typeof id !== "string" || !id || typeof type !== "string" || typeof name !== "string") {
    throw new Error("Invalid Figma layer.");
  }
  if (
    children === undefined &&
    !["CANVAS", "COMPONENT_SET", "COMPONENT", "FRAME", "SECTION", "INSTANCE", "GROUP"].includes(
      type,
    )
  ) {
    return { children: [], id, name, node, type };
  }
  if (!Array.isArray(children)) throw new Error("Incomplete Figma tree. Use full-depth nodes.");
  return { children: children as unknown[], id, name, node, type };
}

// Compare children in their parent's coordinate system. Moving a master or
// rearranging variants in the editor must not flag the entire subtree.
function geometry(node: Fields, parent: Fields | undefined) {
  const fields: Fields = {};
  if (node.absoluteBoundingBox) {
    const { x, y, width, height } = record(node.absoluteBoundingBox);
    if (!node.size) fields.size = [width, height];
    if (parent?.absoluteBoundingBox && !node.relativeTransform) {
      const origin = record(parent.absoluteBoundingBox);
      fields.position = [Number(x) - Number(origin.x), Number(y) - Number(origin.y)];
    }
  }
  if (Array.isArray(node.relativeTransform)) {
    fields.relativeTransform = node.relativeTransform.map((row) =>
      Array.isArray(row) && !parent ? row.slice(0, 2) : row,
    );
  }
  return fields;
}

function collect(item: ReturnType<typeof layer>, family: Family, parent?: Fields) {
  const { id, type, node, children } = item;
  if (family.layers.has(id)) throw new Error("Repeated Figma layer ID.");
  const parts = children.map(layer);
  const {
    children: _children,
    absoluteBoundingBox: _box,
    absoluteRenderBounds: _render,
    relativeTransform: _transform,
    devStatus: _status,
    description: _description,
    descriptionMarkdown: _markdown,
    documentationLinks: _links,
    ...properties
  } = node;
  const fields: Fields =
    type === "COMPONENT_SET"
      ? {
          boundVariables: node.boundVariables,
          componentPropertyDefinitions: node.componentPropertyDefinitions,
          explicitVariableModes: node.explicitVariableModes,
          name: node.name,
          type,
        }
      : { ...properties, ...geometry(node, parent), children: parts.map((part) => part.id) };
  family.layers.set(id, fields);
  for (const child of parts) collect(child, family, type === "COMPONENT_SET" ? undefined : node);
}

function visit(item: ReturnType<typeof layer>, library: Library) {
  if (item.type === "COMPONENT_SET" || item.type === "COMPONENT") {
    if (library.has(item.id)) throw new Error("Repeated Figma master ID.");
    const family: Family = { layers: new Map(), name: item.name };
    collect(item, family);
    library.set(item.id, family);
  } else if (item.type !== "INSTANCE") {
    for (const child of item.children) visit(layer(child), library);
  }
}

export function addRoot(library: Library, nodes: Fields, id: string) {
  if (!nodes[id])
    throw new Error(`Missing Figma root ${id}. Compare its parent page to check removals.`);
  const root = layer(record(nodes[id]).document);
  if (root.id !== id || !["CANVAS", "COMPONENT", "COMPONENT_SET"].includes(root.type)) {
    throw new Error(`Expected a full page or component at ${id}.`);
  }
  visit(root, library);
}

// Keep text, prototype destinations and large vector data out of reports.
const designFields = new Set([
  "size",
  "position",
  "relativeTransform",
  "rectangleCornerRadii",
  "layoutMode",
  "effects",
  "fills",
  "strokes",
  "styles",
  "boundVariables",
  "explicitVariableModes",
]);

function changedValues(fields: string[], a: Fields, b: Fields) {
  const values: Fields = {};
  for (const field of fields) {
    const pair = { after: b[field] ?? null, before: a[field] ?? null };
    if (
      !designFields.has(field) &&
      !Object.values(pair).every(
        (value) => value === null || typeof value === "number" || typeof value === "boolean",
      )
    )
      continue;
    if (JSON.stringify(pair).length <= 2048) values[field] = pair;
  }
  return values;
}

function changedLayers(before: Family, after: Family) {
  const changes: LayerChange[] = [];
  for (const id of new Set([...before.layers.keys(), ...after.layers.keys()])) {
    const a = before.layers.get(id);
    const b = after.layers.get(id);
    if (!a || !b) {
      changes.push({ fields: [], id, status: a ? "removed" : "added" });
      continue;
    }
    const fields = [...new Set([...Object.keys(a), ...Object.keys(b)])]
      .filter((field) => !isDeepStrictEqual(a[field], b[field]))
      .sort();
    if (fields.length)
      changes.push({ fields, id, status: "modified", values: changedValues(fields, a, b) });
  }
  return changes;
}

export function compare(
  before: Library,
  after: Library,
  register: ReturnType<typeof mappings>,
  fileKey: string,
  from: string,
  to: string,
) {
  const changes: FamilyChange[] = [];
  const ids = new Set([...before.keys(), ...after.keys()]);
  if (!ids.size) throw new Error("No component families found in either version.");
  for (const id of [...ids].sort()) {
    const a = before.get(id);
    const b = after.get(id);
    const layers = a && b ? changedLayers(a, b) : [];
    if (a && b && !layers.length) continue;
    const status = !a ? "added" : !b ? "removed" : "modified";
    const url = `https://www.figma.com/design/${fileKey}?version-id=${b ? to : from}&node-id=${encodeURIComponent(id.replace(":", "-"))}`;
    changes.push({
      code: register.get(id) ?? null,
      id,
      layers,
      name: (b ?? a!).name,
      status,
      url,
    });
  }
  return { after: after.size, before: before.size, changes, fileKey, from, to };
}
