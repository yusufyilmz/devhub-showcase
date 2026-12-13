import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Link } from "./Link";

const meta = {
  args: { children: "Open Studio", href: "/studio", prefetch: false },
  component: Link,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "Open Studio" });
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await expect(link).toHaveAttribute("href", "/studio");
  },
  render: (args) => (
    <p className="text-sm">
      <Link {...args} /> to edit your published profile.
    </p>
  ),
};

export const External: Story = {
  args: {
    children: "Next.js documentation",
    href: "https://nextjs.org/docs",
    showExternalIcon: true,
    target: "_blank",
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Next.js documentation" });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  },
};

export const Variants: Story = {
  render: () => (
    <div className="grid justify-items-start gap-md text-sm">
      <Link href="/studio" prefetch={false}>
        Open Studio
      </Link>
      <Link href="mailto:hello@example.com" variant="muted">
        Email support
      </Link>
      <Link href="#link-preview-details" variant="plain">
        Jump to details
      </Link>
      <p className="text-muted-foreground" id="link-preview-details">
        Pages are saved as drafts until you publish them.
      </p>
    </div>
  ),
};
