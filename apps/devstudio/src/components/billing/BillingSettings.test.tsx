// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { entitlementSummary } from "../../lib/billing/entitlement";
import type { BillingAssign } from "../../types/billing/types";
import { BillingSettings } from "./BillingSettings";

describe("BillingSettings", () => {
  afterEach(cleanup);

  it("uses the supplied account actions and refreshes the assignment after saving", async () => {
    let assignedProfileId: string | null = null;
    const assign = vi.fn<BillingAssign>(async ({ profileId }) => {
      assignedProfileId = profileId;
      return { ok: true };
    });
    render(
      <BillingSettings
        assignAction={assign}
        heading={<h1>Subscription settings</h1>}
        readProfileAction={async () => ({
          ok: true as const,
          profile: { id: "alpha", isPublic: false },
        })}
        readSummaryAction={async () => ({
          ok: true as const,
          summary: {
            ...entitlementSummary(null),
            access: "active",
            aiConfigured: true,
            assignedProfileId,
            chatEnabled: false,
            limits: { portfolio_chat: 20, studio_assistant: 5 },
            plan: "pro",
            usage: { portfolio_chat: 0, studio_assistant: 0 },
          },
        })}
        requestAction={async () => Response.json({ available: false }, { status: 503 })}
      />,
    );

    fireEvent.click(await screen.findByRole("button", { name: "Use Pro for my portfolio" }));
    expect(await screen.findByRole("button", { name: "Remove Pro assignment" })).toBeTruthy();
    expect(assign).toHaveBeenCalledExactlyOnceWith({ chatEnabled: false, profileId: "alpha" });
  });
});
