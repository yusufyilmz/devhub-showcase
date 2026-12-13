import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { EventListingsSection } from "./EventListingsSection";

const meta = {
  args: {
    description: "A selection of public events from the studio.",
    emptyLabel: "There are no upcoming events.",
    events: [
      {
        date: "19 Dec",
        dateTime: "2026-12-19",
        href: "/events/fieldwork",
        id: "fieldwork",
        location: "Main hall",
        time: "10:00 CET",
        title: "Fieldwork in public space",
      },
      {
        date: "22 Dec",
        dateTime: "2026-12-22",
        id: "review",
        location: "Online",
        time: "16:00 CET",
        title: "Open studio review",
      },
    ],
    eyebrow: "Curated public events",
    title: "Upcoming events",
  },
  component: EventListingsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-event-listings",
  title: "UI Old/Sections/Events And Booking/Event Listings/Event Listings Section",
} satisfies Meta<typeof EventListingsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CuratedEvents: Story = {
  globals: { brand: "default", mode: "light", theme: "platform" },
  play: async ({ canvas }) => {
    const [first, second] = canvas.getAllByRole("listitem");
    if (!first || !second) throw new Error("The curated list needs two event rows.");
    await expect(within(first).getByText("19 Dec")).toHaveAttribute("datetime", "2026-12-19");
    await expect(first).toHaveTextContent("10:00 CET · Main hall");
    await expect(
      within(first).getByRole("link", { name: "Fieldwork in public space" }),
    ).toHaveAttribute("href", "/events/fieldwork");
    await expect(second).toHaveTextContent("16:00 CET · Online");
  },
};

export const Empty: Story = { args: { events: [] } };
