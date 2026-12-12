import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionHeader } from "../../sections/section-header";
import { Paper } from "../paper";
import { SplitLayout } from "./SplitLayout";

const aside = (
  <SectionHeader
    description="A closer look at the work, decisions and outcomes."
    eyebrow="Selected work"
    id="split-work"
    level={2}
    title="Projects that made things clearer"
  />
);

const content = (
  <div className="flex flex-col gap-lg">
    <Paper title="Research" titleLevel={3}>
      <p className="m-0 text-sm text-muted-foreground">Interviews shaped the onboarding.</p>
    </Paper>
    <Paper title="Identity" titleLevel={3}>
      <p className="m-0 text-sm text-muted-foreground">A calmer palette and clearer type.</p>
    </Paper>
  </div>
);

const meta = {
  args: { aside, children: content, layout: "aside-left" },
  // Variants build their own asides with unique ids.
  component: SplitLayout,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Layout/Split Layout",
} satisfies Meta<typeof SplitLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      {(["aside-left", "aside-right", "stacked"] as const).map((layout) => (
        <div className="flex flex-col gap-xs" key={layout}>
          <span className="text-xs text-muted-foreground">{layout}</span>
          <SplitLayout
            {...args}
            aside={
              <SectionHeader
                description="A closer look at the work, decisions and outcomes."
                eyebrow="Selected work"
                id={`split-work-${layout}`}
                level={2}
                title="Projects that made things clearer"
              />
            }
            layout={layout}
          />
        </div>
      ))}
    </div>
  ),
};
