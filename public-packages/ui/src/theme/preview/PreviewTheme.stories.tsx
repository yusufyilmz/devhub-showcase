import type { Meta, StoryObj } from "@storybook/react-vite";

import { ThemePreviewFrame } from "./PreviewTheme";

const meta = {
  args: {
    accent: "cyan",
    children: (
      <div className="p-xl">
        <h3 className="m-0">Selected work</h3>
        <p className="text-primary">Design and development</p>
      </div>
    ),
    theme: "studio",
  },
  component: ThemePreviewFrame,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Theme/Demo/Preview Theme",
} satisfies Meta<typeof ThemePreviewFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Flat: Story = { args: { accent: "orange", flat: true, theme: "paper" } };

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-xl">
      <ThemePreviewFrame {...args} />
      <ThemePreviewFrame {...args} accent="orange" flat theme="paper" />
    </div>
  ),
};
