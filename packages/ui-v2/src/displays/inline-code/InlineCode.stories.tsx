import type { Meta, StoryObj } from "@storybook/react-vite";

import { InlineCode } from "./InlineCode";

const meta = {
  args: { children: "@shared/ui-v2" },
  component: InlineCode,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Displays/Inline Code",
} satisfies Meta<typeof InlineCode>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InSentence: Story = {
  render: (args) => (
    <p className="max-w-md text-sm text-foreground">
      Import the component from <InlineCode {...args} /> and pass its props.
    </p>
  ),
};
