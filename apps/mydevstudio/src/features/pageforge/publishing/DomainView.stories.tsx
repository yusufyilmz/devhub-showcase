import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { DomainView } from "./DomainView";

const hosted = "https://studio.example.com/olive-kitchen";
const claim = {
  active: false,
  challenge: "10000000-0000-4000-8000-000000000001",
  hostname: "kitchen.example.com",
  verifiedUntil: null,
};
const meta = {
  args: {
    aliases: ["https://studio.example.com/olive"],
    attach: fn(async () => {}),
    canClaim: true,
    claim,
    detach: fn(async () => {}),
    hosted,
    locale: "en",
    primary: hosted,
    siteId: "olive",
    verify: fn(async () => {}),
  },
  component: DomainView,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-19603",
    },
  },
} satisfies Meta<typeof DomainView>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Pending: Story = {
  args: { result: "pending" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Open" })).toHaveAttribute("href", hosted);
    await expect(canvas.getByRole("button", { name: "Verify domain" })).toBeEnabled();
  },
};
export const Verified: Story = {
  args: {
    claim: { ...claim, active: true, verifiedUntil: "2027-01-21T00:00:00Z" },
    primary: "https://kitchen.example.com/",
  },
};
export const NoRelease: Story = { args: { primary: undefined } };
export const Claim: Story = { args: { aliases: [], claim: null } };
export const Duplicate: Story = { args: { claim: null, result: "duplicate" } };
export const Upgrade: Story = { args: { canClaim: false, claim: null } };
export const Detached: Story = { args: { claim: null, locale: "tr", result: "detached" } };
export const VerificationUnavailable: Story = { args: { result: "unavailable" } };
