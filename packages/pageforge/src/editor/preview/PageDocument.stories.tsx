import type { Meta, StoryObj } from "@storybook/react-vite";

import { createSectionPreset } from "../../sections";
import { PageDocument } from "./PageDocument";

const id = (n: number) => `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
let next = 20;
const allocate = () => id(next++);
const services = createSectionPreset({ kind: "services" }, allocate);
const questions = createSectionPreset({ kind: "faq" }, allocate);
services.document.theme = { font: "serif", mode: "dark" };
const meta = {
  args: {
    assets: [],
    assetUrl: (key) => `/images/${key}`,
    content: {
      document: {
        groups: [
          {
            id: id(2),
            slots: [services, questions].map((section) => ({
              id: allocate(),
              placements: [
                {
                  id: allocate(),
                  presentation: { surface: "plain", variant: "composition", width: "contained" },
                  sectionId: section.id,
                  visible: true,
                },
              ],
            })),
            surface: "tinted",
          },
        ],
        schemaVersion: 2,
        title: "Plan a visit",
      },
      sections: [questions, services],
    },
    hrefForPage: () => undefined,
    navigationLabels: {},
    pageId: id(1),
    settings: {
      homePageId: id(1),
      navigation: [],
      schemaVersion: 1,
      theme: "light",
      title: "Olive Kitchen",
    },
  },
  component: PageDocument,
  id: "studio-pageforge-page-document",
  title: "PageForge/Preview/Page Document",
} satisfies Meta<typeof PageDocument>;
export default meta;
export const GroupedPreview: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await canvas.findByText("Private dining");
    await canvas.findByText("Can we book a private room?");
  },
};

const journal = {
  ...meta.args.content,
  sections: [
    questions,
    {
      ...services,
      document: {
        ...services.document,
        content: [
          ...services.document.content,
          {
            binding: {
              collection: "journal",
              entry: "summer",
              field: "summary" as const,
              kind: "post" as const,
            },
            body: "Check back soon",
            id: allocate(),
            kind: "text" as const,
            theme: { brand: "copper" as const },
            visibility: { phone: false },
          },
        ],
      },
    },
  ],
};

export const BoundText: StoryObj<typeof meta> = {
  args: {
    collections: [
      {
        entries: [
          { slug: "summer", summary: "Saturday lunch on the terrace", tags: [], title: "Lunch" },
        ],
        kind: "post",
        page: 1,
        slug: "journal",
        tags: [],
        title: "News",
        total: 1,
      },
    ],
    content: journal,
    device: "desktop",
    siteTheme: { brand: "emerald", spacing: "comfortable" },
  },
  play: async ({ canvas }) => {
    await canvas.findByText("Saturday lunch on the terrace");
  },
};
