import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { SiteImages } from "./SiteImages";

const clip = { bytes: 42, id: "tides.png", label: "Tides", motion: true };
const meta = {
  args: {
    assets: [],
    assetsUrl: "/artwork/motion",
    setApproval: fn(async () => {}),
  },
  component: SiteImages,
  decorators: [
    (Story) => (
      <div className="max-w-sm" onSubmitCapture={(event) => event.preventDefault()}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3127-36713",
    },
  },
  title: "PageForge/Site Builder/Site Images",
} satisfies Meta<typeof SiteImages>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ChooseFile: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByLabelText(/Image file/)).toBeRequired();
    await userEvent.click(canvas.getByRole("radio", { name: "Video or GIF" }));
    await expect(canvas.getByLabelText(/Video or GIF file/)).toHaveAttribute("name", "motion");
    await expect(canvas.queryByLabelText(/Image file/)).toBeNull();
  },
};

export const ReviewPoster: Story = {
  args: { assets: [{ ...clip, status: "pending" }], result: "uploaded" },
  play: async ({ canvas, canvasElement }) => {
    const player = canvasElement.querySelector("video");
    if (!player) throw new Error("Missing video review");
    await expect(player).toHaveAttribute("poster", "/artwork/motion/tides.png");
    await expect(player).toHaveAttribute("src", "/artwork/motion/tides.png?motion=1");
    // Storybook serves static files instead of the authenticated video route.
    player.src = "/artwork/motion/tides.webm";
    await expect(canvas.getByRole("button", { name: "Approve video and poster" })).toBeVisible();
  },
};

export const ConversionUnavailable: Story = {
  args: { assets: [{ ...clip, status: "revoked" }], result: "unavailable" },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3127-37720",
    },
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("alert")).toHaveTextContent("Video conversion is unavailable");
    await expect(canvasElement.querySelector("video")).toBeNull();
  },
};
