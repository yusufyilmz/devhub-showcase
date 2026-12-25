// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { profile } from "@internal/types";

import { PortfolioActionsProvider } from "@/providers/portfolios/PortfolioActionsProvider";
import type { PortfolioActions } from "@/providers/portfolios/portfolio-actions-context";

import { GoogleImportEditor } from "./GoogleImportEditor";

const mocks = vi.hoisted(() => ({
  importProfile: vi.fn(),
  load: vi.fn(),
  request: vi.fn(),
  setup: vi.fn(),
}));

const unusedAction = async () => {
  throw new Error("Not used by Google import.");
};
const actions = {
  google: { importProfile: mocks.importProfile, setup: mocks.setup },
  history: { list: unusedAction, read: unusedAction },
  profile: { knowledge: unusedAction, save: unusedAction },
  publication: { change: unusedAction, load: unusedAction },
} as unknown as PortfolioActions;

function withActions(ui: React.ReactElement) {
  return <PortfolioActionsProvider actions={actions}>{ui}</PortfolioActionsProvider>;
}

vi.mock("@mystudio/services/auth/providers", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@mystudio/services/auth/providers")>();
  return {
    ...actual,
    loadGoogleConsent: mocks.load,
    requestGoogleProfileConsent: mocks.request,
  };
});

const review = {
  notes: [],
  suggestions: [
    { field: "name", value: "Alex Morgan" },
    { field: "birthDate", value: "1990-02-10" },
  ],
};

describe("GoogleImportUi", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.load.mockResolvedValue({});
    mocks.request.mockImplementation((_oauth, options) =>
      options.onToken("ephemeral-token", ["basic", "birthday"]),
    );
    mocks.setup.mockResolvedValue({
      clientId: "123-sample.apps.googleusercontent.com",
      enabled: true,
      ok: true,
    });
    mocks.importProfile.mockResolvedValue({ ok: true, review });
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  async function consent() {
    await waitFor(() =>
      expect(screen.getByLabelText("Birthdate (optional)").hasAttribute("disabled")).toBe(false),
    );
    fireEvent.click(screen.getByLabelText("Birthdate (optional)"));
    fireEvent.click(
      screen.getByLabelText("Let MyDevStudio read my selected Google profile details for review."),
    );
    await waitFor(() =>
      expect(
        screen
          .getByRole("button", { name: "Read selected Google details" })
          .hasAttribute("disabled"),
      ).toBe(false),
    );
    fireEvent.click(screen.getByRole("button", { name: "Read selected Google details" }));
  }
  it("requires consent, reviews every field and applies only checked fields to the draft", async () => {
    const change = vi.fn();
    render(withActions(<GoogleImportEditor onChange={change} profile={profile} />));
    expect(mocks.load).not.toHaveBeenCalled();
    expect(mocks.request).not.toHaveBeenCalled();
    expect(
      screen.getByRole("checkbox", { checked: false, name: "Birthdate (optional)" }),
    ).toBeTruthy();
    await consent();
    await screen.findByText("Review Google profile details");
    expect(change).not.toHaveBeenCalled();
    const apply = screen.getByRole("button", { name: "Apply selected Google details to draft" });
    expect(apply.hasAttribute("disabled")).toBe(true);
    fireEvent.click(screen.getByLabelText("Replace Full name"));
    fireEvent.click(apply);
    expect(change.mock.calls[0]?.[0].name).toBe("Alex Morgan");
    expect(change.mock.calls[0]?.[0].birthDate).toBeUndefined();
    expect(change.mock.calls[0]?.[0].phone).toBe(profile.phone);
    expect(screen.getByText(/Applied selected details to your draft/)).toBeTruthy();
    expect(mocks.importProfile).toHaveBeenCalledExactlyOnceWith({
      categories: ["basic", "birthday"],
      token: "ephemeral-token",
    });
    expect(localStorage.getItem("ephemeral-token")).toBeNull();
  });
  it("ignores a late Google response after cancellation and never opens consent for managed profiles", async () => {
    const change = vi.fn();
    let callback: ((token: string, categories: string[]) => void) | undefined;
    mocks.request.mockImplementation((_oauth, options) => {
      callback = options.onToken;
    });
    const view = render(withActions(<GoogleImportEditor onChange={change} profile={profile} />));
    await consent();
    fireEvent.click(screen.getByRole("button", { name: "Cancel Google import" }));
    callback?.("ephemeral-token", ["basic"]);
    expect(mocks.importProfile).not.toHaveBeenCalled();
    expect(change).not.toHaveBeenCalled();
    view.unmount();
    mocks.setup.mockClear();
    render(withActions(<GoogleImportEditor managed onChange={change} profile={profile} />));
    expect(mocks.setup).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Read selected Google details" })).toBeNull();
  });
});
