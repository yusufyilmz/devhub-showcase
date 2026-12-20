import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { RoleOverview } from "@mydevstudio/ui/portfolio";

import { jobTrackerText, match } from "./jobs.fixtures";

const meta = {
  args: {
    busy: false,
    description: "Improve the usability of a multilingual design system.",
    headingId: "role",
    headingLevel: 3,
    listing: match("Product Designer").listing,
    metadata: ["Remote", "Full time"],
    onOpen: fn(),
    text: jobTrackerText,
  },
  component: RoleOverview,
} satisfies Meta<typeof RoleOverview>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Product Designer" }),
    ).toHaveAttribute("id", "role");
    await expect(canvas.getByRole("link", { name: "Original listing" })).toHaveAttribute(
      "href",
      args.listing.url,
    );
    await userEvent.click(canvas.getByRole("button", { name: "Open application site" }));
    await expect(args.onOpen).toHaveBeenCalledOnce();
  },
};
export const Withdrawn: Story = {
  args: { status: "withdrawn" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Withdrawn")).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
};
export const Unavailable: Story = {
  args: { listing: match("Frontend Developer", "").listing },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Application link unavailable")).toBeVisible();
  },
};
