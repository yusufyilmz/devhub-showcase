import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { CalendarLinkSection } from "./CalendarLinkSection";

const meta = {
  args: sectionStory("calendar-link"),
  component: CalendarLinkSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-calendar-link-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Events And Booking/Booking Link/Calendar Link Section",
} satisfies Meta<typeof CalendarLinkSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("calendar-link", "compact") };

export const BookingPanelOnPhone: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: meta.args.section.items.map((item) => ({
        ...item,
        url: "https://example.test/appointments",
      })),
      title: "Plan an introductory conversation",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 375 }}>
        <Story />
      </div>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("heading", { name: "Plan an introductory conversation" }),
    ).toBeVisible();
    const duration = canvas.getByText("Choose a time for a 20-minute introductory call.");
    const availability = canvas.getByText("Weekdays, 10:00–16:00 CET.");
    const action = canvas.getByRole("link", { name: "View available times" });

    await expect(duration.compareDocumentPosition(availability)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    await expect(availability.compareDocumentPosition(action)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    await expect(action).toHaveAttribute("href", "https://example.test/appointments");
    await userEvent.tab();
    await expect(action).toHaveFocus();

    const panel = action.closest(".calendar-booking-panel");
    // The shared Storybook test project stubs CSS imports.
    if (!panel || getComputedStyle(panel).containerType !== "inline-size") return;
    await expect(duration.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      availability.getBoundingClientRect().top,
    );
    await expect(availability.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      action.getBoundingClientRect().top,
    );
  },
};

export const ListRenderer: Story = {
  args: {
    section: { ...meta.args.section, renderer: "list" },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "View available times" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: /View available times/ })).toHaveAttribute(
      "href",
      "https://example.com/book",
    );
  },
};
