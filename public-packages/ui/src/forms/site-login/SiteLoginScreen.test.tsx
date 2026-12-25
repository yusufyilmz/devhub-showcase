// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SiteLoginScreen } from "./SiteLoginScreen";

const routes = {
  backHref: "/auctions",
  privacyHref: "/policies/privacy",
  sessionEndpoint: "/accounts/sign-in",
  successPath: "/account/bids",
  termsHref: "/policies/terms",
};

describe("SiteLoginScreen", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("uses only the host's session, provider, test and return destinations", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValue({ json: async () => ({ error: "Denied" }), ok: false });
    vi.stubGlobal("fetch", fetcher);
    render(
      <SiteLoginScreen
        googleAction="/accounts/google"
        routes={{ ...routes, localTestEndpoint: "/dev/login" }}
      />,
    );
    expect(screen.getByRole("link", { name: /Back to portfolio/ }).getAttribute("href")).toBe(
      routes.backHref,
    );
    expect(
      screen
        .getByRole("button", { name: /Continue with Google/ })
        .closest("form")
        ?.getAttribute("action"),
    ).toBe("/accounts/google");
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "test@example.com" } });
    fireEvent.submit(screen.getByLabelText("Password").closest("form")!);
    await screen.findByRole("alert");
    expect(fetcher).toHaveBeenCalledWith(
      routes.sessionEndpoint,
      expect.objectContaining({ method: "POST" }),
    );
    fireEvent.click(screen.getByRole("button", { name: /local test user/i }));
    await screen.findByRole("alert");
    expect(fetcher).toHaveBeenLastCalledWith("/dev/login", { method: "POST" });
  });

  it("marks the Google button with the Google icon", () => {
    render(<SiteLoginScreen googleAction="/accounts/google" routes={routes} />);
    const google = screen.getByRole("button", { name: "Continue with Google" });
    expect(google.querySelector("svg")).not.toBeNull();
  });

  it("lets a host replace the default preview without showing both", () => {
    const { container, rerender } = render(<SiteLoginScreen routes={routes} />);
    expect(container.querySelector(".login-preview-stage")).not.toBeNull();
    rerender(<SiteLoginScreen routes={routes} visual={<span>Studio artwork</span>} />);
    expect(container.querySelector(".login-preview-stage")).toBeNull();
    expect(container.querySelector(".login-visual")?.textContent).toContain("Studio artwork");
  });

  it("renders shared login chrome and site copy for Mystudio", () => {
    render(<SiteLoginScreen routes={routes} />);
    expect(screen.getAllByText(/Mystudio/i).length).toBeGreaterThan(0);
    expect(screen.getByRole("heading").textContent).toContain("portfolio studio.");
    expect(screen.getByText(/Open studio/i)).toBeTruthy();
  });

  it("accepts independent site, form and legal copy with English fallbacks", () => {
    render(
      <SiteLoginScreen
        authFailed
        labels={{ password: "Şifre" }}
        legal={{ privacy: { title: "Gizlilik" } }}
        routes={routes}
        siteText={{
          errors: { google_failed: "Giriş başarısız" },
          titleLines: ["Müzayede", "hesabı"],
        }}
      />,
    );
    expect(screen.getByRole("heading").textContent).toContain("Müzayede");
    expect(screen.getByRole("alert").textContent).toBe("Giriş başarısız");
    expect(screen.getByLabelText("Şifre")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Gizlilik" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Terms of Service" })).toBeTruthy();
    expect(screen.getByLabelText("Email")).toBeTruthy();
  });

  it("shows the local shortcut only when the server explicitly allows it", () => {
    const { rerender } = render(<SiteLoginScreen routes={routes} />);
    expect(screen.queryByRole("button", { name: /Continue as local test user/i })).toBeNull();
    rerender(<SiteLoginScreen routes={{ ...routes, localTestEndpoint: "/dev/login" }} />);
    expect(screen.getByRole("button", { name: /Continue as local test user/i })).toBeTruthy();
  });

  it.each([true, false])(
    "keeps public policies available with Google enabled: %s",
    (googleEnabled) => {
      render(
        <SiteLoginScreen
          googleAction={googleEnabled ? "/accounts/google" : undefined}
          routes={routes}
        />,
      );
      expect(screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe(
        routes.privacyHref,
      );
      expect(screen.getByRole("link", { name: "Terms of Service" }).getAttribute("href")).toBe(
        routes.termsHref,
      );
      expect(screen.queryByRole("checkbox")).toBeNull();
      expect(screen.queryByText(/Google sign-in shares your name/) !== null).toBe(googleEnabled);
    },
  );

  it("hides Google and the separator when the provider is unavailable", () => {
    render(<SiteLoginScreen routes={routes} />);
    expect(screen.queryByRole("button", { name: "Continue with Google" })).toBeNull();
    expect(screen.queryByText("or sign in with email")).toBeNull();
    expect(screen.getByLabelText("Email")).toBeTruthy();
  });

  it("submits Google through the supplied action and shows callback failures", async () => {
    const signInWithGoogle = vi.fn(async () => {});
    render(<SiteLoginScreen authFailed googleAction={signInWithGoogle} routes={routes} />);
    expect(screen.getByRole("alert").textContent).toContain("Google sign in did not complete");
    const google = screen.getByRole("button", { name: "Continue with Google" });
    fireEvent.submit(google.closest("form")!);
    await waitFor(() => expect(signInWithGoogle).toHaveBeenCalledOnce());
  });
});
