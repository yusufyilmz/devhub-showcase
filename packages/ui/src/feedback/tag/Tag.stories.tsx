import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Tag } from "./Tag";
import { RemovableTag } from "./Tag.examples";

const tagVariants = ["neutral", "brand", "danger", "info", "success", "warning"] as const;

const tagSizes = ["s", "m", "l"] as const;

const meta = {
  args: { label: "Website", onRemove: fn(), size: "s", variant: "neutral" },
  argTypes: {
    presentation: { control: "select", options: ["tag", "chip"] },
    size: { control: "select", options: tagSizes },
    variant: {
      control: "select",
      options: tagVariants,
    },
  },
  component: Tag,
  id: "ui-feedback-tag",
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Feedback/Tag",
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selectable: Story = {
  args: { label: "Design", onClick: fn(), presentation: "chip", selected: true },
  play: async ({ canvas, userEvent, args }) => {
    const filter = canvas.getByRole("button", { name: "Design" });
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await userEvent.tab();
    await expect(filter).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(args.onClick).toHaveBeenCalledOnce();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect(args.onRemove).toHaveBeenCalledOnce();
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-s">
      {tagVariants.map((variant) => (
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
    <div className="flex flex-wrap items-center gap-sm">
      {tagSizes.map((size) => (
        <Tag {...args} key={size} size={size} />
      ))}
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...tagVariants.map(
          (variant) =>
            [
              `Variant · ${variant}`,
              <Tag key={`Variant · ${variant}`} label="Website" variant={variant} />,
            ] as const,
        ),
        ...tagSizes.map(
          (size) =>
            [`Size · ${size}`, <Tag key={`Size · ${size}`} label="Website" size={size} />] as const,
        ),
        ["Shiny", <Tag key="Shiny" label="Featured" shiny variant="brand" />],
        ["Removable", <RemovableTag key="Removable" />],
      ]}
    />
  ),
};
