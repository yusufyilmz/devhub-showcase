import type { Meta, StoryObj } from "@storybook/react-vite";

import { Paper } from "../../../layout/paper";
import { ContentGroup } from "./ContentGroup";

const blocks = [
  <Paper key="research" title="Research" titleLevel={3}>
    <p className="m-0 text-sm text-muted-foreground">Interviews shaped the onboarding.</p>
  </Paper>,
  <Paper key="identity" title="Identity" titleLevel={3}>
    <p className="m-0 text-sm text-muted-foreground">A calmer palette and clearer type.</p>
  </Paper>,
];

const meta = {
  args: { children: blocks, layout: "stack" },
  component: ContentGroup,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Content Group",
} satisfies Meta<typeof ContentGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      {(["stack", "row", "grid", "split"] as const).map((layout) => (
        <div className="flex flex-col gap-xs" key={layout}>
          <span className="text-xs text-muted-foreground">{layout}</span>
          <ContentGroup layout={layout}>{blocks}</ContentGroup>
        </div>
      ))}
    </div>
  ),
};

export const Masonry: Story = {
  args: {
    children: [
      ...blocks,
      <Paper key="publishing" title="Publishing" titleLevel={3}>
        <p className="m-0 text-sm text-muted-foreground">
          Reusable sections kept the editorial team independent. An accessible component library
          gave them more room to experiment.
        </p>
      </Paper>,
    ],
    layout: "masonry",
  },
};
