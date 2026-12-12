import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Tag } from "./Tag";

function Example({ width = 560 }: { width?: number }) {
  return (
    <div className="mx-auto w-full" style={{ maxWidth: width }}>
      <div className="flex flex-wrap items-center gap-s">
        <Tag label="Design" />
        <Tag label="Published" variant="success" />
        <Tag label="Draft" variant="warning" />
      </div>
    </div>
  );
}
const meta = {
  component: Example,
  tags: ["autodocs"],
  title: "UI Old/Feedback/Tag",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Narrow: Story = { args: { width: 320 } };
export const Wide: Story = { args: { width: 960 } };

export const Variants: Story = {
  render: () => (
    <div className="mx-auto flex max-w-sm flex-wrap items-center gap-s">
      <Tag label="Portfolio" size="l" variant="brand" />
      <Tag label="Needs review" size="s" variant="info" />
      <Tag label="Unavailable" variant="danger" />
      <Tag label="Published" variant="success" />
      <Tag label="Draft" variant="warning" />
      <Tag>Storybook</Tag>
    </div>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="mx-auto w-full max-w-48">
      <Tag label="PortfolioDocumentationForContributors" variant="info" />
    </div>
  ),
};

export const Shiny: Story = {
  render: () => (
    <div className="flex flex-wrap gap-s">
      <Tag label="Portfolio" shiny size="l" variant="brand" />
      <Tag label="Published" shiny size="l" variant="success" />
      <Tag label="Draft" shiny size="l" variant="warning" />
    </div>
  ),
};

export const Interactive: Story = {
  render: function InteractiveTags() {
    const [selected, setSelected] = useState(false);
    const [visible, setVisible] = useState(true);

    return (
      <div className="flex flex-wrap gap-s">
        <Tag label="Design" onClick={() => setSelected(!selected)} selected={selected} shiny />
        {visible && <Tag label="Development" onRemove={() => setVisible(false)} shiny />}
      </div>
    );
  },
};
