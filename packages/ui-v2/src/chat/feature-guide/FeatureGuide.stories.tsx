import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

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
  title: "UI V2/Chat/Feature Guide",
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
