import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { ContactInfoSection } from "./ContactInfoSection";

const meta = {
  args: sectionStory("contact-info"),
  component: ContactInfoSection,
  decorators: [
    (Story, context) => (
      <div style={{ maxWidth: context.parameters.stageWidth }}>
        <PortfolioStoryFrame fullBleed={context.parameters.pageCanvas === true}>
          <Story />
        </PortfolioStoryFrame>
      </div>
    ),
  ],
  id: "ui-old-sections-contact-info-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Contact And Conversion/Contact Information/Contact Info Section",
} satisfies Meta<typeof ContactInfoSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Contact details" })).toBeVisible();
    await expect(canvas.getByText("hello@example.com")).toBeVisible();
    await expect(canvas.getByText("Barcelona, Spain")).toBeVisible();
  },
};
export const Compact: Story = { args: sectionStory("contact-info", "compact") };

const location = {
  body: "12 Example Street\n08001 Barcelona, Spain",
  details: [
    "A short walk from the central market.",
    "Hours may vary on public holidays. Contact us before making a special trip.",
  ],
  id: "location",
  period: "Europe/Madrid",
  title: "Example Studio",
  url: "",
  value: "Barcelona, Spain",
};

const locationItems = [
  location,
  ...(
    [
      ["Monday", "Closed"],
      ["Tuesday", "12:00–22:00"],
      ["Wednesday", "12:00–22:00"],
      ["Thursday", "12:00–22:00"],
      ["Friday", "12:00–23:00"],
      ["Saturday", "12:00–23:00"],
      ["Sunday", "12:00–21:00"],
    ] as const
  ).map(([title, body]) => ({ body, id: title, title, url: "" })),
];

const directionsUrl = "https://example.com/directions";
const approvedViewport = { layout: "fullscreen", pageCanvas: true };
const phoneViewport = { ...approvedViewport, stageWidth: 375 };

export const LocationAndOpeningHours: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: locationItems,
      options: {
        actionUrl: directionsUrl,
        description: "Our address, weekly opening hours and directions in one place.",
        latitude: 41.3874,
        layout: "contact-location-hours",
        longitude: 2.1686,
      },
      title: "Come and find us",
    },
  },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  parameters: approvedViewport,
  play: async ({ canvas }) => {
    const region = canvas.getByRole("region", { name: "Come and find us" });
    await expect(region).toHaveAttribute("data-section-layout", "contact-location-hours");
    await expect(canvas.getByRole("heading", { name: "Opening hours" })).toBeVisible();
    await expect(canvas.getByText("Closed")).toBeVisible();
    await expect(canvas.getByText("All times are local · Europe/Madrid")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Load map" })).toBeEnabled();
    await expect(canvas.getByRole("link", { name: "View map" })).toBeVisible();
    await expect(region.querySelector("iframe")).toBeNull();
    await expect(canvas.getByRole("link", { name: "Get directions" })).toHaveAttribute(
      "href",
      directionsUrl,
    );
  },
};

export const LocationWithoutMap: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: locationItems,
      options: { layout: "contact-location-hours" },
      title: "Come and find us",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Opening hours" })).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Load map" })).not.toBeInTheDocument();
    await expect(canvas.queryByRole("link", { name: "Get directions" })).not.toBeInTheDocument();
  },
};

const visitHours = { body: "Tuesday to Sunday, 12:00–22:00", id: "hours", title: "Hours", url: "" };
const visitAddress = {
  body: "12 Example Street, Old Town",
  id: "address",
  title: "Find us",
  url: "",
};

export const VisitAndBooking: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: [
        { ...visitHours, body: "Tuesday to Sunday, 12:00 – 22:00", details: ["Closed Monday"] },
        { ...visitAddress, details: ["Two minutes from the market"] },
        {
          body: "Opens your own reservation service",
          details: ["Sample destination. Nothing is booked here."],
          id: "booking",
          title: "Book",
          url: "https://example.com/reservations",
        },
      ],
      options: { layout: "contact-visit-booking" },
      title: "Come in",
    },
  },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  parameters: approvedViewport,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Come in" })).toHaveAttribute(
      "data-section-layout",
      "contact-visit-booking",
    );
    await expect(canvas.getByText("Tuesday to Sunday, 12:00 – 22:00")).toBeVisible();
    await expect(canvas.getByText(visitAddress.body)).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Opens your own reservation service" }),
    ).toHaveAttribute("href", "https://example.com/reservations");
  },
};

export const VisitDetails: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: [
        visitHours,
        visitAddress,
        {
          body: "Tell the team about allergies before ordering.",
          id: "dietary",
          title: "Dietary notes",
          url: "",
        },
      ],
      options: { layout: "contact-visit-details" },
      title: "Planning your visit",
    },
  },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  parameters: approvedViewport,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Planning your visit" })).toHaveAttribute(
      "data-section-layout",
      "contact-visit-details",
    );
    await expect(canvas.getByText(visitHours.body)).toBeVisible();
    await expect(canvas.getByText(visitAddress.body)).toBeVisible();
    await expect(canvas.getByText("Tell the team about allergies before ordering.")).toBeVisible();
  },
};

export const LocationAndOpeningHoursMobile: Story = {
  ...LocationAndOpeningHours,
  parameters: phoneViewport,
};

export const VisitAndBookingMobile: Story = { ...VisitAndBooking, parameters: phoneViewport };
export const VisitDetailsMobile: Story = { ...VisitDetails, parameters: phoneViewport };

export const LocationOnly: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: [{ ...location, details: [] }],
      options: { layout: "contact-location-hours" },
      title: "Come and find us",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Example Studio" })).toBeVisible();
    await expect(canvas.queryByRole("heading", { name: "Opening hours" })).not.toBeInTheDocument();
    await expect(
      canvas.queryByText("A short walk from the central market."),
    ).not.toBeInTheDocument();
  },
};
