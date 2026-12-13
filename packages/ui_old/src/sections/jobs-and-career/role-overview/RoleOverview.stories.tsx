import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { RoleOverview } from "./RoleOverview";

const meta = {
  args: {
    application: {
      action: { href: "https://example.com/jobs/designer", label: "Apply on company site" },
      label: "Applications open",
      state: "open",
    },
    company: "Cedar Studio",
    description: "Design accessible digital tools for local teams.",
    metadata: ["Remote", "Full time"],
    title: "Product designer",
  },
  component: RoleOverview,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-role-overview",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2234-1051",
    },
  },
  title: "UI Old/Sections/Jobs And Career/Role Overview",
} satisfies Meta<typeof RoleOverview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OpenRole: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Apply on company site" })).toHaveAttribute(
      "href",
      "https://example.com/jobs/designer",
    );
  },
};

export const ClosedRolePhone: Story = {
  args: { application: { label: "Applications closed", state: "closed" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Applications closed")).toBeVisible();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
  render: (args) => (
    <div style={{ marginInline: "auto", maxWidth: 375 }}>
      <RoleOverview {...args} />
    </div>
  ),
};

export const RoleFacts: Story = {
  args: {
    application: {
      action: { href: "/careers/designer", label: "Apply for this role" },
      label: "Applications open",
      state: "open",
    },
    company: "Careers",
    description: "Help a small product team make complex tools easier to use.",
    facts: [
      { id: "location", label: "Location", value: "Remote in Spain" },
      { id: "team", label: "Team", value: "Design" },
      { id: "employment", label: "Employment", value: "Full time" },
    ],
    metadata: [],
    title: "Senior Product Designer",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Remote in Spain", { selector: "dd" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Apply for this role" })).toHaveAttribute(
      "href",
      "/careers/designer",
    );
  },
};
