import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Wordmark } from "./Wordmark";

const meta = {
  args: { initials: "ST" },
  component: Wordmark,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Brand/Wordmark",
} satisfies Meta<typeof Wordmark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};

export const Large: Story = { args: { size: "lg" } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Medium", <Wordmark key="medium" {...args} size="md" />],
        ["Large", <Wordmark key="large" {...args} size="lg" />],
      ]}
    />
  ),
};
