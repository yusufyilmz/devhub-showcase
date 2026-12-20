import {
  type PageForgeSectionDraft,
  type PageForgeSectionNode,
  pageForgeGroupSettingsSchema,
  pageForgeSectionBackgroundSchema,
  pageForgeSectionBlocks,
  pageForgeSectionCardSchema,
  pageForgeSectionThemeSchema,
} from "@internal/types/page";

import type { SectionCommand } from "./command-schema";

type Fields = Extract<SectionCommand, { type: "set" | "reset" }>;
type Background = NonNullable<PageForgeSectionDraft["document"]["background"]>;

function patchBackground(patch: Background, previous: Background = {}): Background {
  const next = { ...previous, ...patch };
  if (patch.gradient) Reflect.deleteProperty(next, "customGradient");
  if (patch.customGradient) {
    Reflect.deleteProperty(next, "gradient");
    if (patch.customGradient.type === previous.customGradient?.type) {
      next.customGradient = { ...previous.customGradient, ...patch.customGradient };
    }
  }
  // Keep the other controls on a custom layer. A preset replaces the whole layer.
  for (const key of ["dots", "grid", "lines", "mask"] as const) {
    const before = previous[key];
    const after = patch[key];
    if (typeof before === "object" && typeof after === "object")
      next[key] = { ...before, ...after };
  }
  return next;
}

type Card = NonNullable<Extract<PageForgeSectionNode, { kind: "card" }>["card"]>;
function patchCard(patch: Card, previous: Card = {}): Card {
  const next = { ...previous, ...patch };
  if (patch.theme) next.theme = { ...previous.theme, ...patch.theme };
  if (patch.accentGradient)
    next.accentGradient = { ...previous.accentGradient, ...patch.accentGradient };
  if (patch.presentation && previous.presentation?.kind === patch.presentation.kind) {
    next.presentation = Object.assign({}, previous.presentation, patch.presentation);
  }
  return next;
}

export function updateNode(
  node: PageForgeSectionNode,
  changes: Extract<SectionCommand, { type: "update" }>["changes"],
) {
  if (changes.kind !== node.kind) throw new RangeError("Content kind mismatch");
  if (node.kind === "service" && changes.kind === "service" && changes.item) {
    changes.item = { ...node.item, ...changes.item };
  }
  if (
    (node.kind === "card" || node.kind === "service") &&
    (changes.kind === "card" || changes.kind === "service") &&
    changes.card
  ) {
    changes.card = patchCard(changes.card, node.card);
  }
  Object.assign(node, changes);
}

export function resetNode(
  node: PageForgeSectionNode,
  { field, key }: Extract<SectionCommand, { type: "reset-node" }>,
) {
  if (key) {
    if (field === "item" && node.kind === "service") {
      const property = pageForgeSectionBlocks.service.shape.item
        .omit({ title: true })
        .keyof()
        .parse(key);
      Reflect.deleteProperty(node.item, property);
      return;
    }
    if (field !== "card" || (node.kind !== "card" && node.kind !== "service"))
      throw new RangeError("Expected a card property");
    const option = pageForgeSectionCardSchema.keyof().parse(key);
    if (node.card) Reflect.deleteProperty(node.card, option);
    if (!Object.keys(node.card ?? {}).length) Reflect.deleteProperty(node, "card");
    return;
  }
  const shape =
    node.kind === "group"
      ? pageForgeGroupSettingsSchema.shape
      : pageForgeSectionBlocks[node.kind].shape;
  if (field !== "enabled" && !Object.hasOwn(shape, field))
    throw new RangeError("Unsupported field");
  // Required fields are guarded by the same schema as imports and inserts.
  Reflect.deleteProperty(node, field);
}

export function editFields(document: PageForgeSectionDraft["document"], command: Fields) {
  if (command.type === "set") {
    const { theme, background, header, footer, ...rest } = command.fields;
    Object.assign(document, rest);
    if (theme) document.theme = { ...document.theme, ...theme };
    if (background) document.background = patchBackground(background, document.background);
    if (header) document.header = { ...document.header, ...header };
    if (footer) document.footer = { ...document.footer, ...footer };
    return;
  }
  const { field, key } = command;
  if (!key) {
    delete document[field];
    return;
  }
  if (field === "theme") {
    const option = pageForgeSectionThemeSchema.keyof().parse(key);
    if (document.theme) delete document.theme[option];
  } else if (field === "background") {
    const option = pageForgeSectionBackgroundSchema.keyof().parse(key);
    if (document.background) delete document.background[option];
  } else throw new RangeError("Expected a theme or background property");
  if (!Object.keys(document[field] ?? {}).length) delete document[field];
}
