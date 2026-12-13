import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { BoardCollectionSection } from "./BoardCollectionSection";

const meta = {
  args: {
    boards: [
      {
        description: "Design and research",
        href: "/studio/boards/studio",
        id: "studio",
        summary: "4 columns",
        title: "Studio projects",
      },
      {
        description: "Workshops and bookings",
        href: "/studio/boards/events",
        id: "events",
        summary: "3 columns",
        title: "Events",
      },
    ],
    emptyLabel: "No boards yet.",
    openLabel: (title: string) => `Open ${title}`,
    title: "Boards",
  },
  component: BoardCollectionSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-board-collection",
  tags: ["autodocs"],
} satisfies Meta<typeof BoardCollectionSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Collection: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Open Studio projects" })).toHaveAttribute(
      "href",
      "/studio/boards/studio",
    );
  },
};

export const Empty: Story = { args: { boards: [] } };
