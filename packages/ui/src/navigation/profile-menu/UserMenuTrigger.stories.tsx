import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { UserMenuTrigger } from "./UserMenuTrigger";

const meta = {
  args: { initials: "AR", name: "Alex Rivera", subtitle: "Pro plan" },
  component: UserMenuTrigger,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Profile Menu/User Menu Trigger",
} satisfies Meta<typeof UserMenuTrigger>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const Compact: Story = { args: { layout: "compact" } };

export const Centered: Story = { args: { layout: "centered" } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Full", <UserMenuTrigger key="full" {...args} layout="full" />],
        ["Compact", <UserMenuTrigger key="compact" {...args} layout="compact" />],
        ["Centered", <UserMenuTrigger key="centered" {...args} layout="centered" />],
        [
          "Without subtitle",
          <UserMenuTrigger key="without-subtitle" {...args} showSubtitle={false} />,
        ],
        ["Disabled", <UserMenuTrigger key="disabled" {...args} disabled />],
      ]}
    />
  ),
};
