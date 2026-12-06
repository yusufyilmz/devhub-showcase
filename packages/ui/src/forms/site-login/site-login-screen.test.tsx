import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SiteLoginScreen } from "./site-login-screen";

describe("SiteLoginScreen", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders shared login chrome and site copy for MyDevStudio", () => {
    render(<SiteLoginScreen site="my-dev-studio" />);
    // expect(screen.getByText(/MyDevStudio/i)).toBeTruthy();
    expect(screen.getByRole("heading").textContent).toContain("portfolio studio.");
    expect(screen.getByText(/Open studio/i)).toBeTruthy();
  });

  it("shows the local shortcut only when the server explicitly allows it", () => {
    const { rerender } = render(<SiteLoginScreen site="my-dev-studio" />);
    expect(screen.queryByRole("button", { name: /Continue as local test user/i })).toBeNull();
    rerender(<SiteLoginScreen localTestLogin site="my-dev-studio" />);
    expect(screen.getByRole("button", { name: /Continue as local test user/i })).toBeTruthy();
  });

  it.each([true, false])(
    "keeps public policies available with Google enabled: %s",
    (googleEnabled) => {
      render(<SiteLoginScreen googleEnabled={googleEnabled} site="my-dev-studio" />);
      expect(screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe(
        "/auth/privacy",
      );
      expect(screen.getByRole("link", { name: "Terms of Service" }).getAttribute("href")).toBe(
        "/auth/terms",
      );
      expect(screen.queryByRole("checkbox")).toBeNull();
      expect(screen.queryByText(/Google sign-in shares your name/) !== null).toBe(googleEnabled);
    },
  );

  it("hides Google and the separator when the provider is unavailable", () => {
    render(<SiteLoginScreen googleEnabled={false} site="my-dev-studio" />);
    expect(screen.queryByRole("button", { name: "Continue with Google" })).toBeNull();
    expect(screen.queryByText("or sign in with email")).toBeNull();
    expect(screen.getByLabelText("Email")).toBeTruthy();
  });

  it("submits Google through the supplied action and shows callback failures", async () => {
    const signInWithGoogle = vi.fn(async () => {});
    render(<SiteLoginScreen authFailed signInWithGoogle={signInWithGoogle} site="my-dev-studio" />);
    expect(screen.getByRole("alert").textContent).toContain("Google sign in did not complete");
    const google = screen.getByRole("button", { name: "Continue with Google" });
    fireEvent.submit(google.closest("form")!);
    await waitFor(() => expect(signInWithGoogle).toHaveBeenCalledOnce());
  });

  it("maps fitness error codes from site copy", () => {
    render(<SiteLoginScreen errorCode="unconfirmed" site="my-fitness-app" />);
    expect(screen.getByRole("alert").textContent).toContain(
      "Confirm your account before continuing.",
    );
  });
});
