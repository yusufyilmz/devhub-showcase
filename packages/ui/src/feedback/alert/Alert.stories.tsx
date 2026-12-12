import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Alert } from "./Alert";

const meta = {
  args: {
    description: "Review your latest changes.",
    showDescription: true,
    title: "Draft update",
    variant: "default",
  },
  argTypes: {
    variant: { control: "select", options: ["default", "destructive"] },
  },
  component: Alert,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Feedback/Alert",
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Destructive: Story = {
  args: { description: "Try again in a moment.", title: "Save failed", variant: "destructive" },
};

export const TitleOnly: Story = {
  args: { description: undefined, showDescription: false },
};

export const Variants: Story = {
  parameters: { layout: "padded" },
  play: async ({ canvas }) => {
    const messages = [canvas.getByRole("status"), canvas.getByRole("alert")];
    for (const message of messages) {
      await expect(getComputedStyle(message).boxShadow).toContain("0px 2px 4px 0px");
      const tile = message.firstElementChild;
      if (!tile) {
        throw new Error("Missing alert icon tile");
      }
      await expect(getComputedStyle(tile).backgroundColor).toMatch(/\b0\.14\)$/);
    }
  },
  render: (args) => (
    <div className="mx-auto grid w-full max-w-2xl gap-lg sm:grid-cols-2">
      <Alert {...args} variant="default" />
      <Alert {...args} variant="destructive" />
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Default", <Alert {...args} key="Default" />],
        [
          "Destructive",
          <Alert
            description="Try again in a moment."
            key="Destructive"
            title="Save failed"
            variant="destructive"
          />,
        ],
        ["Title only", <Alert {...args} key="Title only" showDescription={false} />],
      ]}
    />
  ),
};
