import type { getPageForgeDrafts } from "@internal/lib/services/pageforge-drafts";
import { pageEditor } from "@internal/pageforge/pages";
import {
  type PageForgePageDraft,
  type PageForgePageScope,
  pageForgePageDraftSchema,
} from "@internal/types/page";

import type { Change, Clarification, Intent } from "./companion-edit";

export function archiveSummary(title: string, names: string[]) {
  const page = `Archive “${title}”`;
  if (!names.length) return page;
  const children = names.length === 1 ? "section" : `${names.length} sections`;
  return `${page} and its ${children} (${names.join(", ")})`;
}

type Context = {
  drafts: Awaited<ReturnType<typeof getPageForgeDrafts>>;
  scope: PageForgePageScope;
  label: string;
  intent: Intent;
  home: boolean;
  design: PageForgePageDraft;
  base: number;
  revision: number;
};

function orderedSections(page: PageForgePageDraft) {
  const sections = new Map(page.sections.map((section) => [section.id, section]));
  return page.document.groups.flatMap((group) =>
    group.slots.flatMap((slot) =>
      slot.placements.map((placement) => {
        const section = sections.get(placement.sectionId);
        if (!section) throw new Error("Missing section");
        return { placement, section };
      }),
    ),
  );
}

function pageChange(ctx: Context, names: string[]): Change | Clarification {
  const {
    intent: { deleting, title, slug },
    home,
    scope,
    design,
    base,
    revision,
    label,
    drafts,
  } = ctx;
  if (deleting && home)
    return { question: "Choose a replacement homepage in Studio before deleting this page." };
  const before = design.document.title;
  return {
    apply: () =>
      drafts.managePage(scope.siteId, deleting ? "archive" : "rename", {
        expectedBuilderRevision: revision,
        expectedRevision: base,
        pageId: scope.pageId,
        slug,
        title,
      }),
    destructive: deleting,
    summary:
      label +
      " · " +
      (deleting ? archiveSummary(before, names) : `Rename “${before}” to “${title}”`),
    target: [scope, base, revision],
  };
}

export function builderChange(ctx: Context): Change | Clarification {
  const {
    drafts,
    scope,
    base,
    revision,
    label,
    intent: { adding, deleting, number, title, kind },
  } = ctx;
  const page = structuredClone(ctx.design);
  const items = orderedSections(page);
  const names = items.map(({ section: { document: doc } }) =>
    doc.kind === "composition"
      ? (doc.header?.title ?? doc.name ?? "Section")
      : (doc.heading ?? doc.kind),
  );
  if (kind === "page") return pageChange(ctx, names);
  const target: unknown[] = [scope, base, revision];
  let description: string;
  if (adding) {
    if (number)
      return {
        question: "Add a new section without a number, or update an existing numbered section.",
      };
    const section = pageEditor.createStarterSection([], "text");
    section.document.header = { title };
    pageEditor.insertPageSection(page, section);
    description = `Add text section “${title}” at the end of the page`;
  } else {
    const index = Number(number) - 1;
    const item = items[index];
    if (!item)
      return {
        question: `Which section? Include its number. ${names.map((name, i) => `#${i + 1} ${name}`).join(", ")}`,
      };
    const { section, placement } = item;
    target.push(placement.id, section.id);
    const doc = section.document;
    if (deleting) {
      pageEditor.removeSection(page, section.id);
      description = `Remove section #${number} “${names[index]}”`;
    } else {
      if (doc.kind === "composition") doc.header = { ...doc.header, title };
      else doc.heading = title;
      description = `Change section #${number} heading “${names[index]}” to “${title}”`;
      if (doc.kind === "composition" && doc.header?.enabled === false)
        description += " (header stays hidden)";
    }
  }
  const validated = pageForgePageDraftSchema.parse(page);
  return {
    apply: () =>
      drafts.saveBuilderRecord({
        basePageRevision: base,
        expectedRevision: revision,
        record: { kind: "page", page: validated, schemaVersion: 1 },
        recordId: scope.pageId,
        siteId: scope.siteId,
      }),
    destructive: deleting,
    summary: `${label} · ${description}`,
    target,
  };
}
