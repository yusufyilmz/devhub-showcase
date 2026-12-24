import {
  type PageForgePageDraft,
  type PageForgeSectionDraft,
  type PageForgeSectionNode,
  pageForgeGalleryLimits,
  pageForgeListLimits,
} from "@internal/types/page";

import type { SectionCommand } from "./command-schema";

export type CopyField = {
  label: string;
  value: string;
  max: number;
  multiline?: boolean;
  required?: boolean;
  command: (value: string) => SectionCommand;
};
function field(
  label: string,
  value: string | undefined,
  command: CopyField["command"],
  options: Partial<Pick<CopyField, "required" | "multiline" | "max">> = {},
): CopyField {
  return { command, label, max: 120, value: value ?? "", ...options };
}

const required = { required: true };
const paragraph = { max: 3000, multiline: true };
const altText = { max: pageForgeGalleryLimits.alt };

// The inspector and the on-canvas editor share field limits and produce the same commands.
export function headingFields({ header }: PageForgeSectionDraft["document"]) {
  return {
    description: field(
      "Description",
      header?.description,
      (description) => ({ fields: { header: { description } }, type: "set" }),
      paragraph,
    ),
    eyebrow: field(
      "Eyebrow",
      header?.eyebrow,
      (eyebrow) => ({ fields: { header: { eyebrow } }, type: "set" }),
      required,
    ),
    title: field(
      "Heading",
      header?.title,
      (title) => ({ fields: { header: { title } }, type: "set" }),
      required,
    ),
  };
}
export function regionFields(
  { cover, footer }: PageForgeSectionDraft["document"],
  region: string,
): CopyField[] {
  if (region === "cover")
    return cover
      ? [
          field(
            "Image description",
            cover.alt,
            (alt) => ({ fields: { cover: { ...cover, alt } }, type: "set" }),
            altText,
          ),
        ]
      : [];
  if (!footer) return [];
  return [
    field(
      "Footer text",
      footer.supportingText,
      (supportingText) => ({ fields: { footer: { supportingText } }, type: "set" }),
      paragraph,
    ),
    ...(footer.actions ?? []).flatMap((item, i) =>
      item.kind === "studio-button"
        ? [
            field(
              `Button ${i + 1} label`,
              item.label,
              (label) => ({ id: item.id, item: { ...item, label }, type: "replace-item" }),
              required,
            ),
          ]
        : [],
    ),
  ];
}

export function blockFields(node: PageForgeSectionNode): CopyField[] {
  const { id, kind } = node;
  switch (kind) {
    case "service":
      return [
        field(
          "Title",
          node.item.title,
          (title) => ({ changes: { item: { title }, kind }, id, type: "update" }),
          required,
        ),
        field(
          "Subtitle",
          node.item.meta,
          (meta) => ({ changes: { item: { meta }, kind }, id, type: "update" }),
          { max: pageForgeListLimits.meta },
        ),
        field(
          "Description",
          node.item.body,
          (body) => ({ changes: { item: { body }, kind }, id, type: "update" }),
          { max: pageForgeListLimits.body, multiline: true },
        ),
      ];
    case "card":
      return [
        field(
          "Title",
          node.title,
          (title) => ({ changes: { kind, title }, id, type: "update" }),
          required,
        ),
        field(
          "Subtitle",
          node.description,
          (description) => ({ changes: { description, kind }, id, type: "update" }),
          { max: 3000 },
        ),
        field(
          "Description",
          node.body,
          (body) => ({ changes: { body, kind }, id, type: "update" }),
          { max: 12000, multiline: true },
        ),
      ];
    case "text":
      return [
        field("Heading", node.heading, (heading) =>
          heading.trim()
            ? { changes: { heading, kind }, id, type: "update" }
            : { field: "heading", id, type: "reset-node" },
        ),
        field("Text", node.body, (body) => ({ changes: { body, kind }, id, type: "update" }), {
          max: 12000,
          multiline: true,
        }),
      ];
    case "faq":
      return node.items.flatMap((item, i) => [
        field(
          `Question ${i + 1}`,
          item.question,
          (question) => ({ id: item.id, item: { ...item, question }, type: "replace-item" }),
          required,
        ),
        field(
          `Answer ${i + 1}`,
          item.answer,
          (answer) => ({ id: item.id, item: { ...item, answer }, type: "replace-item" }),
          { max: 12000, multiline: true },
        ),
      ]);
    case "gallery":
      return node.images.flatMap((item, i) => [
        field(
          `Caption ${i + 1}`,
          item.caption,
          (caption) => ({ id: item.id, item: { ...item, caption }, type: "replace-item" }),
          { max: pageForgeGalleryLimits.caption },
        ),
        field(
          `Image ${i + 1} description`,
          item.alt,
          (alt) => ({ id: item.id, item: { ...item, alt }, type: "replace-item" }),
          altText,
        ),
      ]);
    case "media":
      return [
        field(
          "Image description",
          node.media.alt,
          (alt) => ({ changes: { kind, media: { ...node.media, alt } }, id, type: "update" }),
          altText,
        ),
      ];
    case "links":
      return node.items.map((item, i) =>
        field(
          `Link ${i + 1} label`,
          item.label,
          (label) => ({ id: item.id, item: { ...item, label }, type: "replace-item" }),
          required,
        ),
      );
    default:
      return [];
  }
}

export type SectionTextField = {
  /** "header", "footer" or the ID of the block that shows the text. */
  scope: string;
  field: CopyField;
};

function ownBlockFields(node: PageForgeSectionNode): CopyField[] {
  if (node.kind === "group") return [];
  // Text filled from a collection entry is edited in the collection, not here.
  const bound = [
    node.kind === "card" && node.titleSource?.binding ? "Title" : undefined,
    node.kind === "card" && node.binding ? "Description" : undefined,
    node.kind === "text" && node.binding ? "Text" : undefined,
  ];
  return blockFields(node).filter((item) => !bound.includes(item.label));
}

type PageSection = PageForgePageDraft["sections"][number];

/** Commands edit composed sections. Older section kinds keep their own editor. */
export function isComposedSection(section: PageSection): section is PageForgeSectionDraft {
  return section.document.kind === "composition";
}

/** Every text of a section that the page can show and a command can change. */
export function sectionTextFields(section: PageSection): SectionTextField[] {
  if (!isComposedSection(section)) return [];
  const { document } = section;
  const { header, footer } = document;
  const result: SectionTextField[] = [];
  const add = (scope: string, fields: CopyField[]) =>
    result.push(...fields.filter((field) => field.value).map((field) => ({ field, scope })));
  if (header && header.enabled !== false) {
    const { eyebrow, title, description } = headingFields(document);
    add("header", [eyebrow, title, description]);
  }
  const visit = (nodes: readonly PageForgeSectionNode[]) => {
    for (const node of nodes) {
      if (node.kind === "group") visit(node.children);
      else add(node.id, ownBlockFields(node));
    }
  };
  visit(document.content);
  if (footer && footer.enabled !== false) add("footer", regionFields(document, "footer"));
  return result;
}

export const blockTextNames = ["heading", "body", "title", "description"] as const;
export type BlockTextName = (typeof blockTextNames)[number];
export type BlockText = { blockId: string; name: BlockTextName; field: CopyField };

/** The texts of text and card blocks. Each command changes that one text. */
export function blockTexts(section: PageSection): BlockText[] {
  return sectionTextFields(section).flatMap(({ field, scope }) => {
    const command = field.command(field.value);
    if (command.type !== "update") return [];
    const { changes } = command;
    if (changes.kind !== "text" && changes.kind !== "card") return [];
    const name = blockTextNames.find((key) => key in changes);
    return name ? [{ blockId: scope, field, name }] : [];
  });
}
