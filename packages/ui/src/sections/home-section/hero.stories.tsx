import "./home.css";

import { PortfolioStoryFrame } from "@fixtures/portfolio-story-frame";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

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

export const PreviewSelection: Story = {
  play: async ({ canvas, userEvent }) => {
    const previews = canvas.getByRole("group", { name: "Website previews" });
    const controls = within(previews);
    const portfolio = controls.getByRole("button", { name: "Portfolio" });
    const blog = controls.getByRole("button", { name: "Blog" });

    await expect(portfolio).toHaveAttribute("aria-pressed", "true");
    portfolio.focus();
    await userEvent.tab();
    await expect(blog).toHaveFocus();
    await expect(blog).toHaveAttribute("aria-pressed", "true");
    await expect(portfolio).toHaveAttribute("aria-pressed", "false");
    await waitFor(() => {
      expect(previews.querySelectorAll("[data-preview]")).toHaveLength(1);
      expect(previews.querySelector("[data-preview]")).toHaveAttribute("data-preview", "blog");
    });
  },
};
