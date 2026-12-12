import type { Meta, StoryObj } from "@storybook/react-vite";

import { PreviewFrame } from "./Preview";

const meta = {
  args: { device: "desktop", mode: "draft" },
  component: PreviewFrame,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=864-17254",
    },
  },
  tags: ["autodocs"],
  title: "UI Old/Editors/Preview/Preview Frame",
} satisfies Meta<typeof PreviewFrame>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  render: (args) => <PreviewFrame {...args} className="w-[720px]" />,
};
export const Live: Story = { ...Desktop, args: { mode: "live" } };
export const Phone: Story = {
  args: { device: "phone" },
  render: (args) => <PreviewFrame {...args} />,
};
export const LivePhone: Story = { ...Phone, args: { ...Phone.args, mode: "live" } };
export const DarkPhone: Story = {
  ...Phone,
  args: {
    ...Phone.args,
    address: "mydevstudio.app/studio-preview",
    footerNote: "Draft preview · Only you can see this",
  },
  globals: { mode: "dark" },
};
