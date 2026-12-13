import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { PortfolioPreview } from "./portfolio-preview";
import { HomePreviewThemeProvider } from "./preview-theme";
import { HomeThemeSection } from "./theme-section";

function Example({ width = 1120 }: { width?: number }) {
  return (
    <div style={{ maxWidth: width, width: "100%" }}>
      <PortfolioPreview />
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
  title: "UI Old/Sections/Home Section/Portfolio Preview",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Narrow: Story = { args: { width: 360 } };
export const Wide: Story = { args: { width: 1440 } };
export const CompactPreview: Story = {
  args: { width: 245 },
  play: async ({ canvas, canvasElement }) => {
    const name = canvas.getByRole("heading", { name: "Your name." });
    const avatar = canvasElement.querySelector(".home-sample-avatar");
    if (!avatar) throw new Error("Missing sample avatar");
    const range = document.createRange();
    range.selectNodeContents(name);
    await expect(range.getBoundingClientRect().right).toBeLessThan(
      avatar.getBoundingClientRect().left,
    );
  },
};

export const ThemeLab: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scope = canvasElement.querySelector<HTMLElement>("[data-shadow]");
    const browser = scope?.querySelector(".home-preview-browser");
    if (!scope || !browser) throw new Error("Missing theme preview");
    const soft = getComputedStyle(browser).boxShadow;
    await expect(soft).not.toBe("none");
    try {
      scope.dataset.shadow = "none";
      await expect(getComputedStyle(browser).boxShadow).not.toBe(soft);
    } finally {
      scope.dataset.shadow = "soft";
    }
    await userEvent.click(canvas.getByRole("tab", { name: "CV" }));
    await expect(canvas.getByRole("tab", { name: "CV", selected: true })).toBeVisible();
  },
  render: () => (
    <div data-shadow="soft">
      <HomePreviewThemeProvider>
        <HomeThemeSection />
      </HomePreviewThemeProvider>
    </div>
  ),
};
