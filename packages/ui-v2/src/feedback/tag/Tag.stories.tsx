import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { Tag } from "./Tag";
import { RemovableTag } from "./Tag.examples";

const meta = {
  args: { label: "Website", onRemove: fn(), size: "s", variant: "neutral" },
  argTypes: {
    size: { control: "select", options: ["s", "m", "l"] },
    variant: {
      control: "select",
      options: ["neutral", "brand", "danger", "info", "success", "warning"],
    },
  },
  component: Tag,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Feedback/Tag",
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(["neutral", "brand", "danger", "info", "success", "warning"] as const).map((variant) => (
        <Tag key={variant} label={variant} variant={variant} />
      ))}
    </div>
  ),
};

export const Shiny: Story = {
  args: { label: "Featured", shiny: true, variant: "brand" },
};

export const RemovalAndRestoration: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Remove Portfolio" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.queryByText("Portfolio")).not.toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Restore tag" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByText("Portfolio")).toBeVisible();
  },
  render: () => <RemovableTag />,
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {(["s", "m", "l"] as const).map((size) => (
        <Tag {...args} key={size} size={size} />
      ))}
    </div>
  ),
};
