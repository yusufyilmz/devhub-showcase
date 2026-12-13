import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { HomeStudioSection } from "./studio-features";

const meta = {
  args: { hrefs: {} },
  component: HomeStudioSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-home-section-studio-features",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Home Section/Studio Features",
} satisfies Meta<typeof HomeStudioSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HomepageFeatureList: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual([
      "Create a site that feels like you.",
      "Your work. Your story.",
      "One page. Many personalities.",
      "Shape every chapter.",
      "Make room for your routine.",
      "Create privately. Publish confidently.",
    ]);

    const details = canvas.getByRole("button", {
      name: "Show details for Create a site that feels like you.",
    });
    details.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(details).toHaveAttribute("aria-expanded", "true"));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(details).toHaveAttribute("aria-expanded", "false"));
  },
};
