import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { EventDetailSection } from "./EventDetailSection";

const meta = {
  args: {
    audience: "Designers, researchers and curious neighbors",
    date: "Saturday, 19 December",
    dateTime: "2026-12-19T10:00:00+01:00",
    description: "A fieldwork session on recording how people use shared public spaces.",
    eyebrow: "Studio event",
    introduction: "Meet the neighbors shaping shared public space.",
    labels: {
      about: "About the event",
      audience: "Who it is for",
      date: "Date and time",
      location: "Location",
      registration: "Registration",
      speakers: "Speakers",
      time: "Time",
    },
    location: "Open Studio",
    registration: {
      action: {
        href: "https://example.test/events/fieldwork",
        label: "Register with the organizer",
      },
      note: "The organizer handles availability and registration.",
      status: "Registration open",
    },
    speakers: [
      {
        description: "Researcher in public spaces and wayfinding.",
        id: "alex",
        name: "Alex Morgan",
      },
    ],
    time: "10:00–12:00",
    timeZone: "CET",
    title: "Fieldwork in public space",
    venueAddress: "14 Workshop Lane, Madrid",
  },
  component: EventDetailSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-event-detail",
  title: "UI Old/Sections/Events And Booking/Event Detail/Event Detail Section",
} satisfies Meta<typeof EventDetailSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Registration: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    const region = canvas.getByRole("region", { name: "Fieldwork in public space" });
    const registration = canvas.getByRole("link", { name: "Register with the organizer" });
    const story = canvas.getByRole("heading", { name: "About the event" });
    await expect(registration).toHaveAttribute("href", "https://example.test/events/fieldwork");
    await expect(registration.compareDocumentPosition(story)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    await expect(canvas.getByText("14 Workshop Lane, Madrid")).toBeVisible();
    await expect(canvas.getByText("Alex Morgan")).toBeVisible();
    await expect(canvas.getByText("Meet the neighbors shaping shared public space.")).toBeVisible();
    await expect(
      canvas.getByText("The organizer handles availability and registration."),
    ).toBeVisible();
    await expect(canvas.getByText("Time", { selector: "dt" })).toBeVisible();
    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(region).containerType !== "inline-size") return;
    try {
      region.style.width = "343px";
      await expect(story.getBoundingClientRect().top).toBeGreaterThan(
        registration.getBoundingClientRect().bottom,
      );
    } finally {
      region.style.removeProperty("width");
    }
  },
};

export const OptionalFactsHidden: Story = {
  args: { speakers: [], venueAddress: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("heading", { name: "Speakers" })).toBeNull();
    await expect(canvas.queryByText("14 Workshop Lane, Madrid")).toBeNull();
    await expect(canvas.getByText("Open Studio")).toBeVisible();
  },
};
