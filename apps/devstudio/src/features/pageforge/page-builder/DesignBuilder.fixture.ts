import type { ComponentProps } from "react";

import type { DesignBuilder } from "./DesignBuilder";

const id = (n: number) => `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const pageId = id(1);
const sectionId = id(3);
const source = { collection: "journal", entry: "summer", kind: "post" } as const;
const placement = {
  id: id(6),
  presentation: { surface: "plain", variant: "composition", width: "contained" },
  sectionId,
  visible: true,
} as const;

export const journalDesign = {
  assets: [],
  collections: [
    {
      entries: [
        {
          slug: "summer",
          summary: "Saturday lunch on the terrace",
          tags: [],
          title: "Summer menu",
        },
      ],
      kind: "post",
      page: 1,
      slug: "journal",
      tags: [],
      title: "News",
      total: 1,
    },
  ],
  initial: {
    document: { layout: "flow", placements: [], schemaVersion: 1, title: "Home" },
    revision: 1,
    sections: [],
    slug: "home",
  },
  pageId,
  pages: [{ id: pageId, title: "Home" }],
  settings: {
    homePageId: pageId,
    navigation: [pageId],
    schemaVersion: 1,
    theme: "light",
    title: "Olive Kitchen",
  },
  siteId: id(2),
  snapshot: {
    base: 1,
    page: {
      document: {
        groups: [{ id: id(4), slots: [{ id: id(5), placements: [placement] }] }],
        schemaVersion: 2,
        title: "Home",
      },
      sections: [
        {
          document: {
            content: [
              {
                binding: { ...source, field: "title" },
                body: "Seasonal menu",
                id: id(7),
                kind: "text",
              },
              {
                binding: { ...source, field: "summary" },
                body: "Check back soon",
                id: id(8),
                kind: "card",
                title: "At our table",
              },
            ],
            header: { title: "News" },
            kind: "composition",
            schemaVersion: 2,
          },
          id: sectionId,
        },
      ],
    },
    revision: 2,
  },
} satisfies Omit<ComponentProps<typeof DesignBuilder>, "save">;
