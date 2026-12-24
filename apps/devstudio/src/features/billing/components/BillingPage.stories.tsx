import type { Meta, StoryObj } from "@storybook/react-vite";

import { StudioPageHeading } from "@mystudio/ui/studio";
import { StudioLayout } from "@mystudio/ui/studio-layout";

import type { BillingRequest } from "../types/types";
import { BillingSettings } from "./BillingSettings";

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
  throw new Error("Unexpected billing request.");
};

const summary = {
  access: "free",
  aiConfigured: true,
  assignedProfileId: null,
  chatEnabled: false,
  limits: { portfolio_chat: 0, studio_assistant: 0 },
  periodEnd: null,
  periodStart: null,
  plan: "free",
  usage: { portfolio_chat: 0, studio_assistant: 0 },
};

const meta = {
  args: {
    assignAction: async () => ({ error: "Preview only", ok: false as const }),
    heading: (
      <StudioPageHeading
        description="Review your plan and usage."
        eyebrow="Account and billing"
        title="Subscription settings"
      />
    ),
    readProfileAction: async () => ({
      ok: true as const,
      profile: { id: "fixture", isPublic: false },
    }),
    readSummaryAction: async () => ({ ok: true as const, summary }),
    requestAction: request,
  },
  component: BillingSettings,
  decorators: [
    (Story) => (
      <StudioLayout>
        <Story />
      </StudioLayout>
    ),
  ],
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "Storybook/Billing Page",
} satisfies Meta<typeof BillingSettings>;

export default meta;
type Story = StoryObj<typeof meta>;
export const FreePlan: Story = {};
export const ReturnedFromCheckout: Story = { args: { returned: true } };
