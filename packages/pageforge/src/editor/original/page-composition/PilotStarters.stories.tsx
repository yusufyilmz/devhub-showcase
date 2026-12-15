import type { Meta, StoryObj } from "@storybook/react-vite";

import { pageForgePageContentSchema } from "@shared/types";

import { pageForgePilotStarters } from "../../../templates/templates";
import { PageForgePageComposition, type PageForgePageCompositionProps } from "./PageComposition";

function fixture(key: string, slug = "home"): PageForgePageCompositionProps {
  const starter = pageForgePilotStarters.find(({ id }) => id === key);
  const page = starter?.pages.find((candidate) => candidate.slug === slug);
  if (!starter || !page) throw new Error("Missing Storybook starter");
  return {
    content: pageForgePageContentSchema.parse({ document: page.document, sections: page.sections }),
    hrefForPage: (id) => {
      const target = starter.pages.find((candidate) => candidate.id === id);
      return target ? `#${target.slug}` : undefined;
    },
    navigationLabels: Object.fromEntries(
      starter.pages.map(({ id, document }) => [id, document.title]),
    ),
    pageId: page.id,
    settings: {
      homePageId: starter.pages[0]?.id ?? null,
      navigation: starter.pages.map(({ id }) => id),
      schemaVersion: 1,
      theme: "light",
      title: starter.label,
    },
  };
}

const meta = {
  args: fixture("portfolio"),
  component: PageForgePageComposition,
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[360px]">
        <Story />
      </div>
    ),
  ],
  id: "ui-old-pageforge-page-composition-pilot-starters",
  parameters: { layout: "fullscreen" },
  title: "PageForge/Original/Page Composition/Pilot Starters",
} satisfies Meta<typeof PageForgePageComposition>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Portfolio: Story = {};
export const ProductLaunch: Story = { args: fixture("product-launch") };
const gallery = fixture("photo-gallery");
const testPixel =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR1kAAAAASUVORK5CYII=";
export const PhotoGallery: Story = {
  args: {
    ...gallery,
    assetUrl: () => testPixel,
    content: {
      ...gallery.content,
      sections: gallery.content.sections.map((section, index) =>
        index > 0 && section.document.kind === "hero"
          ? {
              ...section,
              document: {
                ...section.document,
                image: { alt: section.document.heading, assetId: section.id },
              },
            }
          : section,
      ),
    },
  },
};
export const Restaurant: Story = { args: fixture("restaurant-menu") };
export const PrintableMenu: Story = { args: fixture("restaurant-menu", "menu") };
