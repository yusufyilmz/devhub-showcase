import type { Meta, StoryObj } from "@storybook/react-vite";

import { TimelineLayouts } from "./TimelineLayouts";

const meta = {
  args: {
    entries: [
      {
        detail: "Journal of Sample Urban Studies, 14(2), 201–224",
        id: "publications-1",
        links: [
          {
            href: "https://example.com/publications/publications-1/pdf",
            id: "pdf",
            label: "PDF",
          },
          {
            href: "https://example.com/publications/publications-1/data",
            id: "data",
            label: "Data",
          },
          {
            href: "https://example.com/publications/publications-1/cite",
            id: "cite",
            label: "Cite",
          },
        ],
        period: "2025",
        title: "Where the water waits: informal drainage practices in three harbour neighbourhoods",
      },
      {
        detail: "Proceedings of the Sample Conference on Resilient Cities",
        id: "publications-2",
        links: [
          {
            href: "https://example.com/publications/publications-2/pdf",
            id: "pdf",
            label: "PDF",
          },
          {
            href: "https://example.com/publications/publications-2/data",
            id: "data",
            label: "Data",
          },
          {
            href: "https://example.com/publications/publications-2/cite",
            id: "cite",
            label: "Cite",
          },
        ],
        period: "2024",
        title: "Low-cost water-level sensing for street-scale decisions",
      },
      {
        detail: "Sample Review of Planning, 9(1), 33–51",
        id: "publications-3",
        links: [
          {
            href: "https://example.com/publications/publications-3/pdf",
            id: "pdf",
            label: "PDF",
          },
          {
            href: "https://example.com/publications/publications-3/data",
            id: "data",
            label: "Data",
          },
          {
            href: "https://example.com/publications/publications-3/cite",
            id: "cite",
            label: "Cite",
          },
        ],
        period: "2022",
        title: "Listening before modelling: residents as sources in flood mapping",
      },
    ],
    layout: "publications",
    title: "Selected publications",
  },
  component: TimelineLayouts,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-portfolio-and-resume-timeline-layouts",
  title: "UI Old/Sections/Portfolio And Resume/Timeline/Timeline Layouts",
} satisfies Meta<typeof TimelineLayouts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Publications: Story = {};

export const ReleaseNotes: Story = {
  args: {
    entries: [
      {
        detail: "Sample · November",
        id: "release-notes-1",
        period: "v0.4.0",
        title: "Retry with back-off",
      },
      {
        detail: "Sample · September",
        id: "release-notes-2",
        period: "v0.3.1",
        title: "Fixes a lost job on restart",
      },
      {
        detail: "Sample · July",
        id: "release-notes-3",
        period: "v0.3.0",
        title: "Scheduled jobs",
      },
    ],
    layout: "release-notes",
    title: "Releases",
  },
};
