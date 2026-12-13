import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { JobDetail } from "./JobDetail";

const meta = {
  args: {
    application: {
      action: { href: "https://example.com/jobs/designer", label: "Apply on company site" },
      label: "Applications open",
      state: "open",
    },
    facts: [
      { id: "location", label: "Workplace", value: "Remote" },
      { id: "pay", label: "Compensation", value: "€55,000–€70,000" },
    ],
    groups: [
      {
        id: "responsibilities",
        items: [{ id: "design", text: "Design and test accessible tools." }],
        title: "Responsibilities",
      },
      {
        id: "requirements",
        items: [{ id: "experience", text: "Experience shipping digital products." }],
        title: "Requirements",
      },
      {
        id: "benefits",
        paragraphs: [{ id: "flexibility", text: "Flexible hours and a learning budget." }],
        title: "Benefits",
      },
    ],
    role: {
      company: "Cedar Studio",
      description: "Design digital tools for local teams.",
      metadata: ["Full time"],
      title: "Product designer",
    },
  },
  component: JobDetail,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-job-detail",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2354-5912",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  title: "UI Old/Sections/Jobs And Career/Job Detail",
} satisfies Meta<typeof JobDetail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OpenRole: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("link", { name: "Apply on company site" })).toHaveLength(1);
    await expect(canvas.getByText("€55,000–€70,000")).toBeVisible();
  },
};

export const ClosedRolePhone: Story = {
  args: {
    application: { label: "Applications closed", state: "closed" },
    facts: [{ id: "location", label: "Workplace", value: "Remote" }],
    role: {
      ...meta.args.role,
      title: "Principal product designer for accessible public-interest services",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
    await expect(canvas.queryByText("Compensation")).not.toBeInTheDocument();
    const facts = canvas.getByRole("heading", { name: "Job facts" });
    const responsibilities = canvas.getByRole("heading", { name: "Responsibilities" });
    await expect(
      facts.compareDocumentPosition(responsibilities) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  },
  render: (args) => (
    <div style={{ marginInline: "auto", maxWidth: 375 }}>
      <JobDetail {...args} />
    </div>
  ),
};
