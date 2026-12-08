import "./home.css";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { HomeHeroSection } from "./hero";

const action = { href: "/login", label: "Create your portfolio", signedIn: false };
function Example({ width = 1120 }: { width?: number }) {
  return (
    <div style={{ maxWidth: width, width: "100%" }}>
      <HomeHeroSection action={action} createHref="/studio/sites/new" />
    </div>
  );
}
const meta = {
  component: Example,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Home Section/Hero",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Narrow: Story = { args: { width: 360 } };
export const Wide: Story = { args: { width: 1440 } };

export const DecorativeOrbit: Story = {
  play: async ({ canvasElement }) => {
    const orbit = canvasElement.querySelector(".home-hero-orbit");
    await expect(orbit).toHaveAttribute("aria-hidden", "true");
    await expect(orbit?.querySelectorAll(".home-orbit")).toHaveLength(3);
    await expect(orbit?.querySelectorAll("button, img, [data-preview]")).toHaveLength(0);
  },
};
