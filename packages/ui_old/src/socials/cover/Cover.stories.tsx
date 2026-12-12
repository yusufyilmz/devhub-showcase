import type { Meta, StoryObj } from "@storybook/react-vite";

import { Cover } from "./Cover";

const meta = {
  args: { name: "Alex Rivera", role: "visitor", viewport: "desktop" },
  component: Cover,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI Old/Socials/Cover",
} satisfies Meta<typeof Cover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DesktopVisitor: Story = {};
export const DesktopOwner: Story = {
  args: { onChangeCover: () => undefined, role: "owner" },
};
export const Mobile: Story = { args: { viewport: "mobile" } };
