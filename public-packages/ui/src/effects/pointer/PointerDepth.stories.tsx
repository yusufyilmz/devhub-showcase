import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Card } from "../../cards/card";
import { PointerDepth } from "./PointerDepth";

const meta = {
  args: {
    children: (
      <Card description="Move your pointer across it." title="Project case study">
        Outcomes you want readers to take away.
      </Card>
    ),
    className: "max-w-sm",
  },
  component: PointerDepth,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Effects/Pointer/Pointer Depth",
} satisfies Meta<typeof PointerDepth>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const layer = canvas.getByRole("article").parentElement as HTMLElement;
    fireEvent.pointerMove(layer, { clientX: 0, clientY: 0, pointerType: "mouse" });
    await expect(layer).toHaveAttribute("data-pointer", "tilt");
    await expect(layer).toHaveAttribute("data-pointer-active");
  },
};

export const Magnetic: Story = { args: { mode: "magnetic" } };

export const Glare: Story = { args: { sheen: "glare" } };

export const Foil: Story = { args: { sheen: "foil" } };

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, Foil, Glare, Magnetic }} />,
};
