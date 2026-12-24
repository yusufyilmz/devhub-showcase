import { z } from "zod";

import {
  pageForgeSectionLimits as limits,
  pageForgeSectionBlocks,
  pageForgeSectionFieldsSchema,
  pageForgeSectionGroupLayouts,
} from "@internal/types/page";

import { type SectionCommand, sectionCommandSchema } from "./command-schema";

export function allowedSectionChildren(parentDepth: number, connected = true) {
  if (!Number.isInteger(parentDepth) || parentDepth < 0 || parentDepth > limits.depth)
    throw new RangeError("Invalid group depth");
  const kinds = Object.values(pageForgeSectionBlocks)
    .map((block) => block.shape.kind.value)
    .filter((kind) => connected || kind !== "widget");
  return parentDepth === limits.depth ? kinds : [...kinds, "group" as const];
}

/** Data capabilities, independent of which renderers and controls the host has enabled. */
export const sectionCapabilities = {
  blocks: Object.values(pageForgeSectionBlocks).map((schema) => ({
    fields: Object.keys(schema.shape).filter((key) => key !== "id" && key !== "kind"),
    kind: schema.shape.kind.value,
    source: schema.shape.kind.value === "widget" ? "connected" : "authored",
  })),
  commands: sectionCommandSchema.options.map((option) => option.shape.type.value),
  defaults: {
    background: { surface: "transparent" },
    group: { alignment: "left", gap: 24, layout: "stack", smallScreens: "stack" },
  },
  fields: pageForgeSectionFieldsSchema.keyof().options,
  layouts: pageForgeSectionGroupLayouts,
  limits,
  schemaVersion: 2,
  version: 1,
} as const;

/** JSON Schema describes the portable input shape. The reducer still checks semantic constraints. */
export function sectionToolSchema(allowed: readonly SectionCommand["type"][]) {
  const options = sectionCommandSchema.options.filter((option) =>
    allowed.includes(option.shape.type.value),
  );
  if (!options.length) throw new RangeError("No allowed commands");
  const schema = z.array(z.union(options)).min(1).max(limits.nodes);
  return z.toJSONSchema(schema, { io: "input", reused: "ref" });
}
