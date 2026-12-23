import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { FeatureGuide, type FeatureGuideStep } from "./FeatureGuide";

const steps: readonly FeatureGuideStep[] = [
  {
    detail: "Tell visitors who you are, what you do and how to reach you.",
    id: "profile",
    title: "Profile and introduction",
  },
  {
    detail: "Browse example portfolios and see how their CVs look.",
    id: "examples",
    title: "Portfolio examples",
    used: true,
  },
];

const meta = {
  args: {
    agent: "studio",
    description: "Unfinished features are suggested first.",
    onDisableTips: fn(),
    onMarkUsed: fn(),
    steps,
    title: "Build your portfolio",
  },
  component: FeatureGuide,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Chat/Feature Guide",
} satisfies Meta<typeof FeatureGuide>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[560px] max-w-full">
        <Story />
      </div>
    ),
  ],
  play: async ({ args, canvas, userEvent }) => {
    const disableTips = canvas.getByRole("button", { name: "Turn off automatic tips" });
    await expect(disableTips.querySelector("svg")).toBeTruthy();
    await userEvent.click(disableTips);
    await expect(args.onDisableTips).toHaveBeenCalledOnce();
  },
  render: function Interactive(args) {
    const [completed, setCompleted] = useState<string[]>([]);
    return (
      <FeatureGuide
        {...args}
        onMarkUsed={(id) => {
          args.onMarkUsed?.(id);
          setCompleted((current) => [...current, id]);
        }}
        steps={args.steps.map((step) => ({
          ...step,
          used: step.used || completed.includes(step.id),
        }))}
      />
    );
  },
};

export const SyncError: Story = {
  args: { agent: "fitness", syncError: "Check your connection and try again." },
  decorators: [
    (Story) => (
      <div className="w-[560px] max-w-full">
        <Story />
      </div>
    ),
  ],
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ default: meta, SyncError }} wide />,
};
