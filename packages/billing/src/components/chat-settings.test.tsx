// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { entitlementSummary } from "../index";
import {
  type BillingAssign,
  BillingProvider,
  type BillingSummaryRead,
  type ProfileStatusRead,
} from "../provider/billing-context";
import { ChatSettings } from "./chat-settings";

describe("ChatSettings", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("assigns Pro for private editing without opting into visitor chat", async () => {
    let assignedProfileId: string | null = null;
    const readSummary: BillingSummaryRead = async () => ({
      ok: true,
      summary: {
        ...entitlementSummary(null),
        access: "active",
        aiConfigured: true,
        assignedProfileId,
        chatEnabled: false,
        limits: { portfolio_chat: 100, studio_assistant: 5 },
        plan: "pro",
        usage: { portfolio_chat: 0, studio_assistant: 0 },
      },
    });
    const assign = vi.fn<BillingAssign>(async ({ profileId }) => {
      assignedProfileId = profileId;
      return { ok: true };
    });
    const readProfile: ProfileStatusRead = async () => ({
      ok: true,
      profile: { id: "alpha", isPublic: false },
    });
    render(
      <BillingProvider assign={assign} readProfile={readProfile} readSummary={readSummary}>
        <ChatSettings />
      </BillingProvider>,
    );
    fireEvent.click(await screen.findByRole("button", { name: "Use Pro for my portfolio" }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Remove Pro assignment" })).toBeTruthy(),
    );
    expect(assign).toHaveBeenCalledWith({ chatEnabled: false, profileId: "alpha" });
    expect(screen.getByRole("button", { name: "Enable portfolio AI chat" })).toBeTruthy();
  });
});
