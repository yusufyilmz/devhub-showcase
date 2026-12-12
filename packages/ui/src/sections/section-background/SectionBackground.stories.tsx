import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionBackground } from "./SectionBackground";

const meta = {
  args: {
    children: <p className="relative p-6 text-sm font-medium">Section content</p>,
    className: "h-72 w-full max-w-xl",
  },
  component: SectionBackground,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Sections/Section Background",
} satisfies Meta<typeof SectionBackground>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithGradient: Story = {
  args: { gradient: "primary", overlay: "subtle" },
};

export const WithEffect: Story = {
  args: { effect: "aurora", radius: "lg" },
};

export const Presets: Story = {
  render: () => (
    <div className="grid w-full max-w-5xl gap-md sm:grid-cols-2">
      {(["transparent", "editorial", "aurora", "grid", "spotlight", "mesh"] as const).map(
        (preset) => (
          <SectionBackground
            className="grid aspect-[9/4] min-w-64 place-items-center"
            key={preset}
            preset={preset}
          >
            <p className="relative font-semibold capitalize">{preset}</p>
          </SectionBackground>
        ),
      )}
    </div>
  ),
};
