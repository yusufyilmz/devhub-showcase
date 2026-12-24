import {
  type PageForgeSectionItem as Item,
  type PageForgeSectionDraft,
  type PageForgeSectionNode,
  pageForgeSectionItemSchema,
} from "@internal/types/page";

import type { SectionCommand } from "./command-schema";
import { remapSectionIds, sectionReferences } from "./identity";
import { insertAt } from "./tree";

type ItemCommand = Extract<SectionCommand, { type: `${string}-item` }>;
type Owner = { id?: string; items?: Item[]; images?: Item[]; actions?: Item[]; links?: Item[] };

/** Index authored lists only. The draft schema validates each destination's allowed item kinds. */
function listIndex({ document }: PageForgeSectionDraft) {
  const owners = new Map<string, Owner>();
  const entries = new Map<string, { list: Item[]; index: number; item: Item }>();
  function register(id: string, owner: Owner) {
    owners.set(id, owner);
    for (const list of [owner.actions, owner.items, owner.images, owner.links]) {
      list?.forEach((item, index) => {
        entries.set(item.id, { index, item, list });
        register(item.id, item);
      });
    }
  }
  function visit(node: PageForgeSectionNode) {
    register(node.id, node);
    if (node.kind === "group") node.children.forEach(visit);
  }
  if (document.header) register("header", document.header);
  if (document.footer) register("footer", document.footer);
  document.content.forEach(visit);
  return { entries, owners };
}

export function editItems(section: PageForgeSectionDraft, command: ItemCommand) {
  const { entries, owners } = listIndex(section);
  if (command.type === "insert-item") {
    const owner = owners.get(command.ownerId);
    if (!owner) throw new RangeError("Missing item owner");
    const list = owner[command.slot] ?? [];
    insertAt(list, command.index, command.item);
    owner[command.slot] = list;
    return;
  }
  const entry = entries.get(command.id);
  if (!entry) throw new RangeError("Missing item");
  const { list, item, index } = entry;
  switch (command.type) {
    case "replace-item":
      if (item.id !== command.item.id) throw new RangeError("Cannot replace an item's ID");
      list[index] = command.item;
      break;
    case "remove-item":
      list.splice(index, 1);
      break;
    case "move-item":
      list.splice(index, 1);
      insertAt(list, command.index, item);
      break;
    case "duplicate-item": {
      const copy = remapSectionIds(item, command.ids, new Set(sectionReferences(section).id));
      insertAt(list, index + 1, pageForgeSectionItemSchema.parse(copy));
      break;
    }
  }
}
