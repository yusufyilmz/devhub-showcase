import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../../actions/button";
import { SectionHeader } from "./SectionHeader";

const meta = {
  args: {
    description: "A closer look at the work, decisions and outcomes.",
    eyebrow: "Selected work",
    id: "selected-work",
    level: 2,
    title: "Projects that made things clearer",
  },
  component: SectionHeader,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Section Header",
} satisfies Meta<typeof SectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <>
    <Button variant="outline">Filter</Button>
    <Button>View all</Button>
  </>
);

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      {(["stacked", "inline", "compact"] as const).map((layout) => (
        <div className="flex flex-col gap-xs" key={layout}>
          <span className="text-xs text-muted-foreground">{layout}</span>
          <SectionHeader
            {...args}
            actions={actions}
            id={`selected-work-${layout}`}
            layout={layout}
          />
        </div>
      ))}
    </div>
  ),
};

export const WithoutActions: Story = {
  args: { actions: undefined },
};
