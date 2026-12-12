import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Brand } from "./Brand";

const meta = {
  args: { href: "#", label: "mydevstudio." },
  component: Brand,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Brand",
} satisfies Meta<typeof Brand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Platform: Story = {};

export const Portfolio: Story = { args: { initials: "YY.", kind: "portfolio" } };

export const Mark: Story = { args: { kind: "mark", label: "mydevstudio home" } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Platform", <Brand key="platform" {...args} kind="platform" />],
        ["Portfolio", <Brand key="portfolio" {...args} initials="YY." kind="portfolio" />],
        ["Mark", <Brand key="mark" {...args} kind="mark" label="MyDevStudio home" />],
      ]}
    />
  ),
};
