import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { AssistantGlyph } from "./AssistantGlyph";

const meta = {
  args: { size: 15, strokeWidth: 1.25 },
  component: AssistantGlyph,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Chat/Chat Assistant Glyph/Assistant Glyph",
} satisfies Meta<typeof AssistantGlyph>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-4 text-foreground">
      <AssistantGlyph size={15} />
      <AssistantGlyph size={20} />
      <AssistantGlyph size={28} />
    </div>
  ),
};

export const InLabel: Story = {
  render: () => (
    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground">
      <AssistantGlyph />
      Studio
    </span>
  ),
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, InLabel, Sizes }} />,
};
