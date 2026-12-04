// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { type BillingSummary, entitlementSummary } from "../index";
import {
  type BillingAssign,
  BillingProvider,
  type BillingSummaryRead,
  type ProfileStatusRead,
} from "../provider/billing-context";
import { AccountOverview } from "./account-overview";
import { ChatSettings } from "./chat-settings";

const billing: BillingSummary = {
  ...entitlementSummary(null),
  access: "active",
  assignedProfileId: "alpha",
  chatEnabled: true,
  limits: { portfolio_chat: 20, studio_assistant: 5 },
  periodEnd: "2026-11-07T12:00:00Z",
  plan: "pro",
  usage: { portfolio_chat: 3, studio_assistant: 5 },
};

const profileOk: ProfileStatusRead = async () => ({
  ok: true,
  profile: { id: "alpha", isPublic: false },
});

describe("AccountOverview", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  it("shows separate exhausted/private states and clamped remaining allowances", () => {
    render(
      <AccountOverview
        aiConfigured={true}
        billing={billing}
        profile={{ id: "alpha", isPublic: false }}
      />,
    );
    expect(screen.getByText(/No attempts remain/)).toBeTruthy();
    expect(screen.getByText(/Your portfolio is private/)).toBeTruthy();
    expect(screen.getByText(/5 \/ 5 attempts used. 0 remaining/)).toBeTruthy();
    expect(screen.getByText(/3 \/ 20 attempts used. 17 remaining/)).toBeTruthy();
    expect(screen.getByLabelText("Private editing assistant usage").getAttribute("value")).toBe(
      "5",
    );
    expect(
      screen
        .getByText(/Access period ends/)
        .querySelector("time")
        ?.getAttribute("datetime"),
    ).toBe(billing.periodEnd);
  });
  it("refreshes usage without writes or AI calls and recovers from storage failure", async () => {
    let unavailable = true;
    const readSummary: BillingSummaryRead = async () =>
      unavailable
        ? { error: "Unavailable", ok: false }
        : { ok: true, summary: { ...billing, aiConfigured: true } };
    const assign = vi.fn<BillingAssign>();
    const readProfile: ProfileStatusRead = async () =>
      unavailable
        ? { error: "Unavailable", ok: false, status: 503 }
        : { ok: true, profile: { id: "alpha", isPublic: false } };
    render(
      <BillingProvider assign={assign} readProfile={readProfile} readSummary={readSummary}>
        <ChatSettings />
      </BillingProvider>,
    );
    await screen.findByRole("alert");
    expect(screen.queryByRole("button", { name: "Enable portfolio AI chat" })).toBeNull();
    unavailable = false;
    fireEvent.click(screen.getByRole("button", { name: "Refresh status" }));
    await screen.findByText("Pro is active");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText(/No attempts remain/)).toBeTruthy();
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Refresh status" }).hasAttribute("disabled")).toBe(
        false,
      ),
    );
    expect(assign).not.toHaveBeenCalled();
  });
  it("keeps refresh failures visible instead of leaving stale ready controls", async () => {
    const readSummary = vi.fn<BillingSummaryRead>(async () => ({
      ok: true,
      summary: { ...billing, aiConfigured: true },
    }));
    render(
      <BillingProvider readProfile={profileOk} readSummary={readSummary}>
        <ChatSettings />
      </BillingProvider>,
    );
    await screen.findByText("Pro is active");
    readSummary.mockResolvedValue({ error: "Unavailable", ok: false });
    fireEvent.click(screen.getByRole("button", { name: "Refresh status" }));
    await screen.findByRole("alert");
    expect(screen.queryByText("Pro is active")).toBeNull();
    expect(screen.queryByRole("button", { name: "Remove Pro assignment" })).toBeNull();
  });
});
