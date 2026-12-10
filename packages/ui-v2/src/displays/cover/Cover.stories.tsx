import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StudioButton } from "../../actions/studio-button";
import { Cover } from "./Cover";

const meta = {
  args: {
    coverSrc: "/examples/blog-cover.svg",
    name: "Alex Rivera",
    onChangeCover: fn(),
    viewer: "owner",
    viewport: "desktop",
  },
  component: Cover,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-5xl">
      <Cover {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI V2/Displays/Cover",
} satisfies Meta<typeof Cover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Visitor: Story = {
  args: {
    actions: <StudioButton variant="primary">Connect</StudioButton>,
    onChangeCover: undefined,
    viewer: "visitor",
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid max-w-5xl gap-(--spacing-xl)">
      {(["desktop", "tablet", "mobile"] as const).map((viewport) => (
        <Cover {...args} key={viewport} viewport={viewport} />
      ))}
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Change cover" }));
    await expect(args.onChangeCover).toHaveBeenCalledOnce();
  },
};

export const WithoutCover: Story = { args: { coverSrc: undefined } };
