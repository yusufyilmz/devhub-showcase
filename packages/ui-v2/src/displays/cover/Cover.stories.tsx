import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StudioButton } from "../../actions/studio-button";
import { Cover } from "./Cover";

const coverSrc =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#0f172a"/></linearGradient></defs><rect width="1200" height="600" fill="url(#g)"/></svg>',
  );

const meta = {
  args: {
    coverSrc,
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
  title: "UI v2/Displays/Cover",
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
