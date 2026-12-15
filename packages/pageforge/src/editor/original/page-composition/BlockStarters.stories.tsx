import type { Meta, StoryObj } from "@storybook/react-vite";

import { pageForgePageContentSchema } from "@shared/types";

import { pageForgeStarters } from "../../../templates/templates";
import { PageForgePageComposition, type PageForgePageCompositionProps } from "./PageComposition";

function fixture(
  key: string,
  theme: PageForgePageCompositionProps["settings"]["theme"] = "light",
  slug?: string,
): PageForgePageCompositionProps {
  const starter = pageForgeStarters.find(({ id }) => id === key);
  const page = slug
    ? starter?.pages.find((candidate) => candidate.slug === slug)
    : starter?.pages[0];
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
      theme,
      title: starter.label,
    },
  };
}

const meta = {
  args: fixture("saas-landing"),
  component: PageForgePageComposition,
  id: "ui-old-pageforge-page-composition-block-starters",
  parameters: { layout: "fullscreen" },
  title: "PageForge/Original/Page Composition/Block Starters",
} satisfies Meta<typeof PageForgePageComposition>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SaasClassic: Story = {};
export const SaasClassicDark: Story = { args: fixture("saas-landing", "dark") };
export const SaasMinimal: Story = { args: fixture("saas-minimal") };
export const AppLaunch: Story = { args: fixture("app-launch") };
export const ComingSoon: Story = { args: fixture("coming-soon") };
export const LinkInBioCreator: Story = { args: fixture("links-creator") };
export const LinkInBioCreatorDark: Story = { args: fixture("links-creator", "dark") };
export const LinkInBioBusiness: Story = { args: fixture("links-business") };
export const LinkInBioMusic: Story = { args: fixture("links-music") };
export const Agency: Story = { args: fixture("agency") };
export const Course: Story = { args: fixture("course") };
export const Conference: Story = { args: fixture("conference") };
export const LocalService: Story = { args: fixture("local-service") };
export const PersonalResume: Story = { args: fixture("personal-resume") };

/** Fictional sample art: soft gradient tiles in varied aspect ratios. */
const sampleArt = Array.from({ length: 9 }, (_value, index) => {
  const hue = (index * 37 + 180) % 360;
  const [width, height] =
    index % 3 === 0 ? [800, 1000] : index % 3 === 1 ? [1200, 800] : [900, 900];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 55% 62%)"/><stop offset="1" stop-color="hsl(${(hue + 50) % 360} 60% 32%)"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><circle cx="${width * 0.7}" cy="${height * 0.3}" r="${Math.min(width, height) * 0.12}" fill="hsl(${hue} 80% 90% / .7)"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
});

function withImages(key: string, slug?: string): PageForgePageCompositionProps {
  const base = fixture(key, "light", slug);
  const { content } = base;
  const ids = sampleArt.map(
    (_src, index) => `60000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`,
  );
  return {
    ...base,
    assetUrl: (id) => sampleArt[ids.indexOf(id)],
    content: {
      ...content,
      sections: content.sections.map((section) =>
        section.document.kind === "gallery"
          ? {
              ...section,
              document: {
                ...section.document,
                images: ids.map((assetId, index) => ({
                  alt: `Sample photo ${index + 1}`,
                  assetId,
                  caption: index % 4 === 0 ? `Sample caption ${index + 1}` : undefined,
                })),
              },
            }
          : section,
      ),
    },
  };
}

export const PhotographerPlaceholders: Story = {
  args: { ...fixture("photographer"), mediaPlaceholders: true },
};
export const PhotographerWithImages: Story = { args: withImages("photographer") };
export const PortfolioGalleries: Story = { args: withImages("photographer", "portfolio") };
export const CreatorPhotosDark: Story = {
  args: (() => {
    const props = withImages("links-creator", "photos");
    return { ...props, settings: { ...props.settings, theme: "dark" as const } };
  })(),
};
export const EditorialPortfolioHome: Story = {
  args: fixture("editorial-portfolio"),
  parameters: { pageCanvas: true },
};
export const EditorialPortfolioAbout: Story = {
  args: fixture("editorial-portfolio", "system", "about"),
  parameters: { pageCanvas: true },
};
export const EditorialPortfolioCaseStudy: Story = {
  args: withImages("editorial-portfolio", "field-kit"),
  parameters: { pageCanvas: true },
};
export const EditorialPortfolioGallery: Story = {
  args: withImages("editorial-portfolio", "gallery"),
  parameters: { pageCanvas: true },
};
