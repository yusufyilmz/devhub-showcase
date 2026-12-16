import {
  type PageForgeSectionDraft,
  type PageForgeSectionNode,
  pageForgeGroupSettingsSchema,
  pageForgeSectionBackgroundSchema,
  pageForgeSectionBlocks,
  pageForgeSectionCardSchema,
  pageForgeSectionThemeSchema,
} from "@shared/types/page";

import type { SectionCommand } from "./command-schema";

type Fields = Extract<SectionCommand, { type: "set" | "reset" }>;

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
    if (changes.card.theme) changes.card.theme = { ...node.card?.theme, ...changes.card.theme };
    changes.card = { ...node.card, ...changes.card };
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
    if (background) document.background = { ...document.background, ...background };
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
