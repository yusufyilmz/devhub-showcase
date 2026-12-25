import type { PageForgeSection } from "@internal/types";
import type { PageForgePageDraft, PageForgeSectionDraft } from "@internal/types/page";

import type { StarterArtwork } from "./starter-artwork";

type Document = PageForgeSectionDraft["document"];
type Node = Document["content"][number];
type Card = Extract<Node, { kind: "card" }>;
type Group = Extract<Node, { kind: "group" }>;
type Action = NonNullable<NonNullable<Document["header"]>["actions"]>[number];
type ButtonAction = Extract<Action, { destination: unknown }>;
type Row = PageForgePageDraft["document"]["groups"][number];
type Placement = Row["slots"][number]["placements"][number];
type RowOptions = Omit<Row, "id" | "slots"> & { padding?: Placement["presentation"]["padding"] };
type SectionFields = Omit<Document, "kind" | "schemaVersion" | "content"> & { content?: Node[] };
type Menu = Extract<PageForgeSection, { kind: "text" }>;

/** Collects the rows and sections of one designed page. Ids count up from the page's number. */
export function designKit(page: number) {
  let count = 0;
  const groups: Row[] = [];
  const sections: PageForgePageDraft["sections"] = [];
  const id = () => {
    count += 1;
    return `40000000-0000-4000-8000-${String(page * 1000 + count).padStart(12, "0")}`;
  };

  return {
    button: (
      label: string,
      destination: ButtonAction["destination"],
      style: ButtonAction["style"] = "primary",
    ): ButtonAction => ({ destination, id: id(), kind: "button", label, size: "lg", style }),

    card: (title: string, fields: Partial<Omit<Card, "id" | "kind" | "title">> = {}): Card => ({
      id: id(),
      kind: "card",
      title,
      ...fields,
    }),

    group: (
      fields: Omit<Group, "id" | "kind" | "children">,
      children: Group["children"],
    ): Group => ({ children, id: id(), kind: "group", ...fields }),

    /** The finished page. Call it after the rows. */
    page: (title: string, document: Partial<PageForgePageDraft["document"]> = {}) =>
      ({
        document: { groups, heading: "hero", schemaVersion: 2, title, ...document },
        sections,
      }) satisfies PageForgePageDraft,

    picture: (
      art: StarterArtwork,
      alt: string,
      fields: Partial<Omit<Extract<Node, { kind: "media" }>["media"], "assetId" | "alt">> = {},
    ): Extract<Node, { kind: "media" }> => ({
      id: id(),
      kind: "media",
      media: { alt, assetId: art.id, ...fields },
    }),

    /** One row with a section in each column. */
    row: ({ padding, ...options }: RowOptions, ...columns: (SectionFields | Menu)[]) => {
      groups.push({
        id: id(),
        slots: columns.map((column) => {
          const sectionId = id();
          const menu = "schemaVersion" in column;
          if (menu) sections.push({ document: column, id: sectionId });
          else {
            const { content = [], ...fields } = column;
            sections.push({
              document: { content, kind: "composition", schemaVersion: 2, ...fields },
              id: sectionId,
            });
          }
          return {
            id: id(),
            placements: [
              {
                id: id(),
                presentation: {
                  // A dish list has no padding of its own.
                  ...((padding || (menu && options.gap === "none")) && {
                    padding: padding ?? "roomy",
                  }),
                  surface: "plain",
                  variant: menu ? "prose" : "composition",
                  width: options.width ?? "contained",
                },
                sectionId,
                visible: true,
              },
            ],
          };
        }),
        ...options,
      });
    },

    text: (body: string, fields: Partial<Extract<Node, { kind: "text" }>> = {}) =>
      ({ body, id: id(), kind: "text", ...fields }) satisfies Node,
  };
}
