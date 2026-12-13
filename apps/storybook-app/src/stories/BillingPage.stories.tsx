import type { Meta, StoryObj } from "@storybook/react-vite";

import { BillingSettings } from "@shared/billing/components";
import type { BillingRequest } from "@shared/billing/types";
import { StudioHeading, StudioShell } from "@shared/ui_old/portfolio";
import { ThemeToggle } from "@shared/ui_old/theme";

const request: BillingRequest = async (input, init) => {
  if (init?.method && init.method !== "GET") {
    return Response.json({ code: "unavailable" }, { status: 503 });
  }
  if (input.endsWith("/pricing")) {
    return Response.json({
      amount: 1800,
      available: true,
      chatLimit: 100,
      currency: "usd",
      editorLimit: 30,
      interval: "month",
      mode: "test",
    });
  }
  return Response.json({
    access: "free",
    aiConfigured: true,
    assignedProfileId: null,
    chatEnabled: false,
    limits: { portfolio_chat: 0, studio_assistant: 0 },
    periodEnd: null,
    periodStart: null,
    plan: "free",
    usage: { portfolio_chat: 0, studio_assistant: 0 },
  });
};

const meta = {
  args: {
    heading: (
      <StudioHeading
        description="Review your plan and usage."
        eyebrow="Account and billing"
        title="Subscription settings"
      />
    ),
    readProfile: async () => ({ ok: true, profile: { id: "fixture", isPublic: false } }),
    request,
  },
  component: BillingSettings,
  decorators: [
    (Story) => (
      <StudioShell
        contentId="admin-content"
        tools={
          <div className="admin-tools flex items-center gap-3">
            <ThemeToggle />
          </div>
        }
      >
        <Story />
      </StudioShell>
    ),
  ],
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "Storybook/Billing Page",
} satisfies Meta<typeof BillingSettings>;

export default meta;
type Story = StoryObj<typeof meta>;
export const FreePlan: Story = {};
export const ReturnedFromCheckout: Story = { args: { returned: true } };
