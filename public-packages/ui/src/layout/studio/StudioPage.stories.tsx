import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Button } from "../../actions/button";
import type { BackgroundProps } from "../background/types";
import { StudioLayout } from "./StudioLayout";
import { StudioPage } from "./StudioPage";

const meta = {
  args: {
    children: <p className="rounded-xl border border-border bg-card p-lg">Page content</p>,
    title: "Site boards",
  },
  component: StudioPage,
  decorators: [
    (Story) => (
      <div className="translate-z-0">
        <StudioLayout links={[{ href: "/studio", label: "Sites" }]} showFooter={false}>
          <Story />
        </StudioLayout>
      </div>
    ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Layout/Studio/Studio Page",
} satisfies Meta<typeof StudioPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const withBackground = (background: BackgroundProps): Story => ({
  args: { background },
  play: async ({ canvas, canvasElement }) => {
    const layer = canvasElement.querySelector("[data-page-background]");
    await expect(layer).toBeVisible();
    await expect(getComputedStyle(layer?.closest("[data-page=studio]") as Element).isolation).toBe(
      "isolate",
    );
    await expect(canvas.getByRole("heading", { level: 1 })).toBeVisible();
  },
});

export const Default: Story = {};

export const FullHeading: Story = {
  args: {
    actions: <Button href="#new">New board</Button>,
    back: { href: "#studio", label: "Studio" },
    description: "Plan work for each of your sites.",
  },
};

export const Aurora = withBackground({ effect: "aurora" });
export const Mesh = withBackground({ effect: "mesh" });
export const Orbs = withBackground({ effect: "orbs" });
export const Waves = withBackground({ effect: "waves" });
export const Eclipse = withBackground({ effect: "eclipse" });
export const FoldedLight = withBackground({ effect: "folded-light" });
export const PortfolioHalo = withBackground({ effect: "portfolio-halo" });
export const Dots = withBackground({ dots: "wide" });
export const PlatformGradient = withBackground({ gradient: "platform" });

export const AllVariants: StoryObj = {
  decorators: [],
  render: () => <StoryGallery stories={{ default: meta, Eclipse, FullHeading, PortfolioHalo }} />,
};
