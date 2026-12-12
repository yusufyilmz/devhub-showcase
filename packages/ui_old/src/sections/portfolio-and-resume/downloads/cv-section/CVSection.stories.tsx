import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { CVSection } from "./CVSection";

const meta = {
  component: CVSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-cv-download",
  parameters: { layout: "fullscreen" },
  title: "UI Old/Sections/Portfolio And Resume/Downloads/CV Section",
} satisfies Meta<typeof CVSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DownloadPanel: Story = {};

export const Phone: Story = {
  args: { cvFileName: "portfolio-cv.pdf", cvHref: "/examples/portfolio/cv.pdf" },
  play: async ({ canvas, canvasElement }) => {
    const download = canvas.getByRole("link", { name: "Download CV" });
    await expect(download).toHaveAttribute("href", "/examples/portfolio/cv.pdf");
    await expect(download).toHaveAttribute("download", "portfolio-cv.pdf");
    const preview = canvasElement.querySelector('[data-slot="cv-document-preview"]');
    await expect(preview).toBeVisible();
    await expect(preview).toHaveAttribute("aria-hidden", "true");
    await expect(download.nextElementSibling).toBe(preview);
  },
  render: (args) => (
    <div style={{ maxWidth: 375 }}>
      <CVSection {...args} />
    </div>
  ),
};
