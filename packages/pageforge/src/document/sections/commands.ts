import {
  type PageForgeSectionDraft,
  pageForgeSectionDraftSchema,
  pageForgeSectionNodeSchema,
} from "@internal/types/page";

import { type SectionCommand, sectionCommandBatchSchema } from "./command-schema";
import { editFields, resetNode, updateNode } from "./fields";
import { remapSectionIds, sectionReferences } from "./identity";
import { editItems } from "./items";
import { childrenOf, findNode, groupSiblings, insertAt } from "./tree";

function editNode(
  section: PageForgeSectionDraft,
  command: Extract<
    SectionCommand,
    {
      type: "move" | "remove" | "duplicate" | "update" | "layout" | "ungroup" | "reset-node";
    }
  >,
) {
  const { node, siblings, index } = findNode(section, command.id);
  switch (command.type) {
    case "move": {
      // Resolve after removal so descendants are never legal destinations.
      siblings.splice(index, 1);
      insertAt(childrenOf(section, command.parentId), command.index, node);
      break;
    }
    case "remove":
      siblings.splice(index, 1);
      break;
    case "duplicate": {
      const copy = remapSectionIds(node, command.ids, new Set(sectionReferences(section).id));
      insertAt(siblings, index + 1, pageForgeSectionNodeSchema.parse(copy));
      break;
    }
    case "update":
      return updateNode(node, command.changes);
    case "reset-node":
      return resetNode(node, command);
    case "layout":
      if (node.kind !== "group") throw new RangeError("Expected a group");
      Object.assign(node, command.settings);
      break;
    case "ungroup":
      if (node.kind !== "group") throw new RangeError("Expected a group");
      siblings.splice(index, 1, ...node.children);
      break;
  }
}

function edit(section: PageForgeSectionDraft, command: SectionCommand) {
  const { document } = section;
  switch (command.type) {
    case "insert":
      return insertAt(childrenOf(section, command.parentId), command.index, command.node);
    case "group":
      return groupSiblings(section, command.ids, {
        ...command.settings,
        children: [],
        id: command.id,
        kind: "group",
      });
    case "set":
    case "reset":
      return editFields(document, command);
    case "insert-item":
    case "replace-item":
    case "remove-item":
    case "move-item":
    case "duplicate-item":
      return editItems(section, command);
    case "visibility": {
      const slot = document[command.slot];
      if (slot) slot.enabled = command.enabled;
      else if (command.slot === "cover") throw new RangeError("Choose a cover first");
      else document[command.slot] = { enabled: command.enabled };
      return;
    }
    default:
      return editNode(section, command);
  }
}

/** No mutation of caller data. Validate every intermediate tree so a later command cannot mask a bad edit. */
export function applySectionCommands(
  section: PageForgeSectionDraft,
  commands: readonly SectionCommand[],
): PageForgeSectionDraft {
  let next = pageForgeSectionDraftSchema.parse(section);
  let live = new Set(sectionReferences(next).id);
  const retired = new Set<string>();
  for (const command of sectionCommandBatchSchema.parse(commands)) {
    edit(next, command);
    next = pageForgeSectionDraftSchema.parse(next);
    const updated = new Set(sectionReferences(next).id);
    for (const id of live) if (!updated.has(id)) retired.add(id);
    if (updated.intersection(retired).size) throw new RangeError("Cannot reuse a removed ID");
    live = updated;
  }
  return JSON.stringify(section) === JSON.stringify(next) ? section : next;
}
