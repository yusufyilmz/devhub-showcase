import type { Meta, StoryObj } from "@storybook/react-vite";

import { DetailFact } from "./DetailFact";

const meta = {
  args: {
    label: "Published",
    value: "8 December 2026",
  },
  component: DetailFact,
  parameters: { layout: "padded" },
  render: (args) => (
    <dl className="flex flex-wrap gap-(--spacing-xl)">
      <DetailFact {...args} />
    </dl>
  ),
  title: "UI V2/Displays/Detail Fact",
} satisfies Meta<typeof DetailFact>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Group: Story = {
  render: () => (
    <dl className="flex flex-wrap gap-(--spacing-xl)">
      <DetailFact label="Published" value="8 December 2026" />
      <DetailFact label="Owner" value="Studio owner" />
      <DetailFact label="Status" value="Live" />
    </dl>
  ),
};
