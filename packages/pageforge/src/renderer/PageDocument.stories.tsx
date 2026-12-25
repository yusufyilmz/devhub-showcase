import { type ComponentProps, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import type { PageForgePageDraft } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";

import { readPage, serializePage } from "../document/pages";
import { createSectionPreset } from "../document/sections";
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

function visitPage(
  mode: "light" | "dark",
  header: "standard" | "compact",
  spacing: "compact" | "spacious",
  overrides = true,
): PageForgePageDraft {
  const narrow = header === "compact";
  const sections: PageForgePageDraft["sections"] = [
    {
      document: {
        background: { surface: "transparent" },
        content: [],
        header: {
          actions: [
            {
              destination: { type: "external", url: "https://example.test/visit" },
              id: id(603),
              kind: "button",
              label: "Reserve a place at the table",
            },
          ],
          description:
            "Join the kitchen team for a walk through the olive grove and a shared lunch.",
          eyebrow: "Open kitchen · Sunday at noon",
          layout: "responsive",
          title: narrow
            ? "Zeytinlikte bir pazar günü, bahçeden sofraya birlikte hazırladığımız uzun bir öğle yemeği"
            : "Lunch in the olive grove",
          variant: "display",
        },
        kind: "composition",
        schemaVersion: 2,
        theme: overrides ? { font: "serif", mode: mode === "light" ? "dark" : "light" } : undefined,
      },
      id: id(600),
    },
    questions,
  ];
  return {
    document: {
      groups: sections.map((section, index) => ({
        gap: index && overrides ? "tight" : undefined,
        id: id(610 + index),
        minHeight: index ? undefined : narrow ? "full" : "half",
        slots: [
          {
            id: id(620 + index),
            placements: [
              {
                id: id(630 + index),
                presentation: { surface: "plain", variant: "composition", width: "reading" },
                sectionId: section.id,
                visible: true,
              },
            ],
          },
        ],
        surface: index ? "muted" : "gradient",
        width: index ? "contained" : "bleed",
      })),
      header,
      heading: "hero",
      schemaVersion: 2,
      theme: { mode, spacing },
      title: "Plan a visit",
    },
    sections,
  };
}

export const FullWidthHero: StoryObj<typeof meta> = {
  args: { content: visitPage("light", "standard", "compact") },
  play: async ({ canvas, canvasElement }) => {
    const skip = canvas.getByRole("link", { name: "Skip to content" });
    const frame = canvasElement.querySelector<HTMLElement>(
      `[id="${skip.getAttribute("href")?.slice(1)}"]`,
    )!;
    const title = canvas.getByRole("heading", { level: 1 });
    const row = title.closest<HTMLElement>('[data-page-width="bleed"]');
    const section = title.closest<HTMLElement>("section");
    if (!row || !section) throw new Error("Missing full-width hero");
    await expect(title).toHaveTextContent("Lunch in the olive grove");
    await expect(row.getBoundingClientRect().left).toBe(frame.getBoundingClientRect().left);
    await expect(row.getBoundingClientRect().right).toBe(frame.getBoundingClientRect().right);
    await expect(section.offsetWidth).toBeLessThanOrEqual(760);
    await expect(getComputedStyle(title).color).toBe(getComputedStyle(row).color);
    await expect(canvas.getByRole("link", { name: /Reserve a place/ })).toBeVisible();
    await expect(canvas.getByText("Can we book a private room?")).toBeVisible();
  },
};

const motionPage = visitPage("light", "standard", "compact");
const heroRow = motionPage.document.groups[0];
if (heroRow) {
  heroRow.backgroundAssetId = id(99);
  heroRow.backgroundMotion = true;
  heroRow.backgroundOverlay = "strong";
}

export const MotionHero: StoryObj<typeof meta> = {
  args: {
    assets: [id(99)],
    assetUrl: () => "/artwork/motion/tides.png",
    content: motionPage,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvasElement.querySelector('[data-slot="motion-poster"]')).toBeVisible();
    await expect(canvasElement.querySelector("video")).toBeNull();
    await expect(canvas.getByRole("link", { name: /Reserve a place/ })).toBeVisible();
    await expect(canvas.getByText("Can we book a private room?")).toBeVisible();
  },
};

export const NarrowHero: StoryObj<typeof meta> = {
  args: { content: visitPage("dark", "compact", "spacious") },
  globals: { theme: "bloom" },
  play: async ({ canvas }) => {
    const frame = canvas.getByTestId("narrow-hero");
    await frame.ownerDocument.fonts.ready;
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    const title = canvas.getByRole("heading", { level: 1 });
    const row = title.closest<HTMLElement>('[data-page-width="bleed"]');
    if (!row) throw new Error("Missing hero");
    const action = canvas.getByRole("link", { name: /Reserve a place/ });
    await expect(action).toBeVisible();
    await expect(action.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      row.getBoundingClientRect().bottom,
    );
    await expect(getComputedStyle(title).color).toBe(getComputedStyle(row).color);
  },
  render: (args) => (
    <div className="w-full max-w-[320px]" data-testid="narrow-hero">
      <PageDocument {...args} />
    </div>
  ),
};

function DensityComparison(args: ComponentProps<typeof PageDocument>) {
  const [spacious, setSpacious] = useState(false);
  const [overrides, setOverrides] = useState(true);
  const page = visitPage("light", "standard", spacious ? "spacious" : "compact", overrides);
  return (
    <div className="grid min-w-0 gap-md">
      <div className="flex flex-wrap gap-sm">
        <Button aria-pressed={spacious} onClick={() => setSpacious(!spacious)} variant="outline">
          Spacious page
        </Button>
        <Button onClick={() => setOverrides(!overrides)} variant="outline">
          {overrides ? "Clear local settings" : "Restore local settings"}
        </Button>
      </div>
      <div className="min-w-0 overflow-auto">
        <div data-testid="canvas-size">
          <PageDocument {...args} content={page} embedded />
        </div>
      </div>
    </div>
  );
}

export const InheritedSpacing: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    const frame = canvas.getByTestId("canvas-size");
    const hero = frame.querySelector<HTMLElement>('[data-page-width="bleed"]');
    const list = frame.querySelector<HTMLElement>('[data-page-width="contained"]');
    if (!hero || !list) throw new Error("Missing page rows");
    const heading = canvas.getByRole("heading", { name: "Lunch in the olive grove" });
    const action = canvas.getByRole("link", { name: /Reserve a place/ });
    await frame.ownerDocument.fonts.ready;
    for (const width of [320, 390, 768, 1440]) {
      frame.style.width = `${width}px`;
      await expect(frame.scrollWidth).toBe(width);
      await expect(hero.offsetWidth).toBe(width);
      await expect(action.getBoundingClientRect().right).toBeLessThanOrEqual(
        frame.getBoundingClientRect().right,
      );
    }
    frame.style.removeProperty("width");
    const compact = getComputedStyle(hero).gap;
    const tight = getComputedStyle(list).gap;
    await expect(heading.closest("[data-mode]")).toHaveAttribute("data-mode", "dark");
    await expect(list).toHaveAttribute("data-mode", "light");
    await userEvent.click(canvas.getByRole("button", { name: "Spacious page" }));
    await expect(getComputedStyle(hero).gap).not.toBe(compact);
    await expect(getComputedStyle(list).gap).toBe(tight);
    await userEvent.click(canvas.getByRole("button", { name: "Clear local settings" }));
    await expect(getComputedStyle(list).gap).toBe(getComputedStyle(hero).gap);
    await expect(heading.closest("[data-mode]")).toHaveAttribute("data-mode", "light");
    await expect(list).toHaveAttribute("data-mode", "light");
  },
  render: (args) => <DensityComparison {...args} />,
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
