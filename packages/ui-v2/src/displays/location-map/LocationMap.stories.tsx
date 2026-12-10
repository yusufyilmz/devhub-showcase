import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { LocationMap } from "./LocationMap";

const meta = {
  args: {
    latitude: 41.3874,
    longitude: 2.1686,
    title: "Barcelona, Spain",
  },
  component: LocationMap,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Displays/LocationMap",
} satisfies Meta<typeof LocationMap>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-md">
      <LocationMap {...args} />
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Load location map" });
    await userEvent.click(button);
    await expect(canvasElement.querySelector("iframe")).not.toBeNull();
  },
  render: (args) => (
    <div className="max-w-md">
      <LocationMap {...args} />
    </div>
  ),
};

export const InvalidCoordinates: Story = {
  args: { latitude: 120, longitude: 2 },
};
