import type { Meta, StoryObj } from "@storybook/react-vite";
import { CalendarDays, FileText, Globe2, Layers3, Palette, PenLine } from "lucide-react";
import { expect } from "storybook/test";

import { Card } from "../cards";
import { PreviewThumbnail } from "../editors/preview";
import { cardStoryImages } from "../storybook/card-story-images";
import { CodeBlock } from "./code";
import { FeatureMasonry } from "./feature-masonry/FeatureMasonry";

const meta = { title: "UI Old/Display/Display Handoffs" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Code: Story = {
  render: () => (
    <div className="grid gap-md">
      <CodeBlock className="w-[420px]" tabIndex={0}>
        {'<Button variant="primary">\n  Save changes\n</Button>'}
      </CodeBlock>
      <CodeBlock className="w-[252px]" tabIndex={0}>
        {
          'const palette = getAppearance({ theme: "studio", accent: "cyan", font: "geist", spacing: "comfortable" });\napplyAppearance(palette);'
        }
      </CodeBlock>
    </div>
  ),
};
export const DarkCode: Story = {
  ...Code,
  globals: { brand: "default", mode: "dark", theme: "platform" },
};

const features = [
  { Icon: Globe2, title: "Publish your portfolio" },
  { Icon: Palette, title: "Choose your style" },
  { Icon: FileText, title: "Build your CV" },
  { Icon: Layers3, title: "Explore layouts" },
  { Icon: PenLine, title: "Tell your story" },
  { Icon: CalendarDays, title: "Plan upcoming work" },
];

export const CompactMasonry: Story = {
  render: () => (
    <FeatureMasonry className="w-[343px] max-w-full" columns={1}>
      {features.map(({ Icon, title }) => (
        <Card
          key={title}
          reveal={{
            brief: "Personalize this part of your site.",
            heading: (
              <>
                <div className="grid min-h-28 place-items-center rounded-lg border border-border bg-muted">
                  <Icon aria-hidden="true" className="size-8 text-primary" />
                </div>
                <h3 className="mt-sm">{title}</h3>
              </>
            ),
            title,
          }}
        >
          <PreviewThumbnail headline={title} kind="page" />
        </Card>
      ))}
    </FeatureMasonry>
  ),
};

export const ProjectMedia: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Previous slide" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Next slide" })).toBeVisible();
  },
  render: () => (
    <Card
      className="w-[512px] max-w-full"
      project={{
        images: [
          { alt: "Illustrated blue hills at sunrise", src: cardStoryImages.morning },
          { alt: "Illustrated purple hills at night", src: cardStoryImages.evening },
        ],
        projectHref: "#project",
        title: "Field photographs",
      }}
    />
  ),
};
