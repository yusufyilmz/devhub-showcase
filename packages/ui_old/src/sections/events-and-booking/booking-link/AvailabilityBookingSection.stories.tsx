import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { AvailabilityBookingSection } from "./AvailabilityBookingSection";

const meta = {
  args: {
    availability: "Appointments are offered on weekday afternoons.",
    description: "Choose a service and open the booking provider to find a time.",
    services: [
      {
        action: { href: "https://example.test/intro", label: "Choose an introduction" },
        description: "A brief discussion about your project.",
        duration: "20 minutes",
        id: "intro",
        title: "Introductory call",
      },
      {
        action: { href: "https://example.test/review", label: "Choose a review" },
        description:
          "A review of your current direction, requirements and the next decisions your team needs to make.",
        duration: "60 minutes",
        id: "review",
        title: "Project review",
      },
    ],
    timeZone: "Times are shown in Europe/Madrid.",
    title: "Availability and booking",
  },
  component: AvailabilityBookingSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-availability-booking",
  title: "UI Old/Sections/Events And Booking/Booking Link/Availability Booking Section",
} satisfies Meta<typeof AvailabilityBookingSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Services: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Appointments are offered on weekday afternoons.")).toBeVisible();
    await expect(canvas.getByText("Times are shown in Europe/Madrid.")).toBeVisible();
    const intro = canvas.getByRole("link", { name: "Choose an introduction" });
    const review = canvas.getByRole("link", { name: "Choose a review" });
    await expect(review).toHaveAttribute("href", "https://example.test/review");
    await userEvent.tab();
    await expect(intro).toHaveFocus();
    const section = canvas.getByRole("region", { name: "Availability and booking" });
    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(section).containerType !== "inline-size") return;
    try {
      section.style.width = "800px";
      await expect(review.getBoundingClientRect().top).toBeCloseTo(
        intro.getBoundingClientRect().top,
      );
      section.style.width = "343px";
      await expect(review.getBoundingClientRect().top).toBeGreaterThan(
        intro.getBoundingClientRect().bottom,
      );
    } finally {
      section.style.removeProperty("width");
    }
  },
};
