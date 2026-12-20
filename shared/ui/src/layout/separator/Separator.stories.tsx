import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Separator } from "./Separator";

const meta = {
  args: { decorative: true, orientation: "horizontal" },
  component: Separator,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Layout/Separator",
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="flex w-64 flex-col gap-md text-sm text-foreground">
      <span>Profile</span>
      <Separator {...args} />
      <span>Settings</span>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-lg text-sm text-foreground">
      <div className="flex w-64 flex-col gap-md">
        <span>Horizontal</span>
        <Separator />
      </div>
      <div className="flex h-7 items-stretch gap-md">
        <span>Left</span>
        <Separator orientation="vertical" />
        <span>Right</span>
      </div>
    </div>
  ),
};

export const Announced: Story = {
  args: { decorative: false },
  render: (args) => (
    <div className="flex w-64 flex-col gap-md text-sm text-foreground">
      <span>Draft</span>
      <Separator {...args} />
      <span>Published</span>
    </div>
  ),
};

export const SemanticAndDecorative: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("separator")).toHaveLength(1);
  },
  render: () => (
    <div className="flex w-64 flex-col gap-md text-sm text-foreground">
      <span>Workspace</span>
      <Separator className="shrink opacity-70" decorative={false} />
      <span>Profile</span>
      <Separator />
      <span>Settings</span>
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={(
        [
          ["Decorative", true],
          ["Announced", false],
        ] as const
      ).flatMap(([label, decorative]) => [
        [
          `${label} · horizontal`,
          <div className="grid gap-sm text-sm" key={`${label} · horizontal`}>
            <span>Profile</span>
            <Separator decorative={decorative} />
            <span>Settings</span>
          </div>,
        ],
        [
          `${label} · vertical`,
          <div className="flex items-stretch gap-sm text-sm" key={`${label} · vertical`}>
            <span>Draft</span>
            <Separator decorative={decorative} orientation="vertical" />
            <span>Published</span>
          </div>,
        ],
      ])}
    />
  ),
};
