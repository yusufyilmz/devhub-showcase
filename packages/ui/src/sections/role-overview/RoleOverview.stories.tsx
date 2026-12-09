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
  globals: { brand: "platform", mode: "dark" },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2234-1051",
    },
  },
  title: "UI/Sections/Role Overview",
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
