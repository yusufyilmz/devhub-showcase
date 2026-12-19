import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import type { PageForgePageDraft } from "@shared/types/page";

import { readPage, serializePage } from "../../pages";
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

export const ResponsiveVisibility: StoryObj<typeof meta> = {
  args: { content: journal },
  play: async ({ canvas }) => {
    const text = await canvas.findByText("Check back soon");
    if (!text.closest(".max-md\\:hidden")) throw new Error("Missing phone visibility rule");
  },
};

const illustrations = [
  { alt: "Illustrated journal", assetId: id(501), caption: "Field notes" },
  { alt: "Color palette", assetId: id(502), caption: "Color study" },
];

function mixedPreview(layout: "masonry" | "cards", answers: "tabs" | "carousel") {
  const section = createSectionPreset({ kind: "services" }, allocate);
  const gallery = createSectionPreset({ images: illustrations, kind: "gallery" }, allocate).document
    .content[0];
  const faq = createSectionPreset({ kind: "faq" }, allocate).document.content[0];
  if (gallery?.kind !== "gallery" || faq?.kind !== "faq")
    throw new Error("Missing collection fixture");
  section.document.content.push({ ...gallery, layout }, { ...faq, layout: answers });
  const legacy = {
    document: {
      body: "An original text section.",
      kind: "text" as const,
      schemaVersion: 1 as const,
    },
    id: allocate(),
  };
  const page: PageForgePageDraft = {
    document: {
      groups: [
        {
          id: allocate(),
          slots: [
            {
              id: allocate(),
              placements: [
                {
                  id: allocate(),
                  presentation: { surface: "plain", variant: "composition", width: "contained" },
                  sectionId: section.id,
                  visible: true,
                },
                {
                  id: allocate(),
                  presentation: { surface: "plain", variant: "prose", width: "reading" },
                  sectionId: legacy.id,
                  visible: true,
                },
              ],
            },
          ],
        },
      ],
      schemaVersion: 2,
      title: "Gatherings",
    },
    sections: [legacy, section],
  };
  return {
    assets: illustrations.map((image) => image.assetId),
    assetUrl: (key: string) =>
      key === id(501) ? "/masonry/field-notes.svg" : "/masonry/color-study.svg",
    content: readPage(serializePage(page)),
  };
}

export const MixedCollections: StoryObj<typeof meta> = {
  args: mixedPreview("masonry", "tabs"),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Private dining")).toBeVisible();
    await expect(canvas.getByText("An original text section.")).toBeVisible();
    await expect(canvas.getByText("Field notes").closest('[data-renderer="masonry"]')).toBeTruthy();
    await userEvent.click(canvas.getByRole("tab", { name: "Can we book a private room?" }));
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() =>
      expect(canvas.getByRole("tab", { name: "Are there vegetarian menus?" })).toHaveAttribute(
        "aria-selected",
        "true",
      ),
    );
    await expect(
      canvas.getByText("Yes, please mention dietary preferences when booking."),
    ).toBeVisible();
  },
};

export const NarrowCollections: StoryObj<typeof meta> = {
  args: mixedPreview("masonry", "tabs"),
  globals: { motion: "reduced", theme: "bloom" },
  play: async ({ canvas }) => {
    await canvas.findByText("Field notes");
    const frame = canvas.getByTestId("narrow-page");
    await frame.ownerDocument.fonts.ready;
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    for (const tab of canvas.getAllByRole("tab")) {
      const label = tab.querySelector("span") ?? tab;
      await expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth);
    }
  },
  render: (args) => (
    <div className="w-full max-w-[287px]" data-testid="narrow-page">
      <PageDocument {...args} />
    </div>
  ),
};

export const CardsAndCarousel: StoryObj<typeof meta> = {
  args: mixedPreview("cards", "carousel"),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Color study").closest('[data-renderer="cards"]')).toBeTruthy();
    const next = canvas.getByRole("button", { name: "Next slide" });
    await waitFor(() => expect(next).toBeEnabled());
    await userEvent.click(next);
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Previous slide" })).toBeEnabled(),
    );
  },
};

const inquiryContent: PageForgePageDraft = {
  ...meta.args.content,
  sections: [
    questions,
    {
      ...services,
      document: {
        ...services.document,
        content: [
          {
            body: "Tell us about your project.",
            id: allocate(),
            inquiry: { recipient: "studio@example.test" },
            kind: "text",
          },
        ],
      },
    },
  ],
};
export const PublishedInquiry: StoryObj<typeof meta> = {
  args: { allowEmailDraft: true, content: inquiryContent },
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getAllByRole("textbox")[0]).toBeEnabled());
  },
};
export const OwnerInquiry: StoryObj<typeof meta> = {
  args: { allowEmailDraft: true, content: inquiryContent, ownerPreview: true },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole("textbox")[0]).toBeDisabled();
    await expect(canvasElement.querySelector("form")).toBeNull();
  },
};
