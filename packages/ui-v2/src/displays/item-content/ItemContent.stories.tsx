import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemContent } from "./ItemContent";

const meta = {
  args: {
    body: "A concise description of the work, approach and outcome.",
    period: "2025 — present",
    value: "Design systems",
  },
  component: ItemContent,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-md">
      <ItemContent {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI V2/Displays/Item Content",
} satisfies Meta<typeof ItemContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Summary: Story = {};

export const WithDetails: Story = {
  args: {
    details: ["Component library for three product teams", "Documented in Storybook"],
    href: "https://example.com/case-study",
    linkLabel: "Open original",
  },
};

export const Quote: Story = {
  args: {
    body: "The handover was clear and the team kept shipping.\n\nWe reused the system across every new screen.",
    quote: true,
    value: "Client feedback",
  },
};

export const MetadataHidden: Story = {
  args: { period: undefined, value: undefined },
};

export const Default: Story = { ...WithDetails };
