import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Badge } from "./Badge";

const badgeVariants = ["default", "secondary", "destructive", "outline", "ghost", "link"] as const;

const meta = {
  args: { children: "Default" },
  argTypes: {
    variant: {
      control: "select",
      options: badgeVariants,
    },
  },
  component: Badge,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Feedback/Badge",
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-sm">
      {badgeVariants.map((variant) => (
        <Badge key={variant} variant={variant}>
          Default
        </Badge>
      ))}
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={badgeVariants.map((variant) => [
        variant,
        <Badge key={variant} variant={variant}>
          Draft
        </Badge>,
      ])}
    />
  ),
};
