// @vitest-environment jsdom

import { renderToStaticMarkup } from "react-dom/server";

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LoginPanel } from "./LoginPanel";

describe("LoginPanel", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  it("configures the same login panel for a fitness app without portfolio endpoints", () => {
    render(
      <LoginPanel
        description="Keep your training in sync"
        googleAction="/fitness/google"
        sessionEndpoint="/fitness/session"
        successPath="/fitness/dashboard"
        title="Fitness account"
      />,
    );
    expect(screen.getByRole("heading").textContent).toBe("Fitness account");
    expect(
      screen
        .getByRole("button", { name: "Continue with Google" })
        .closest("form")
        ?.getAttribute("action"),
    ).toBe("/fitness/google");
    const password = screen.getByLabelText("Password");
    expect(password.getAttribute("autoComplete")).toBe("current-password");
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(password.getAttribute("type")).toBe("text");
    fireEvent.click(screen.getByRole("button", { name: "Hide password" }));
    expect(password.getAttribute("type")).toBe("password");
  });
  it("keeps the same decorative Orbs artwork when Float is switched off", () => {
    const props = {
      description: "Manage and publish your portfolio.",
      sessionEndpoint: "/session",
      successPath: "/studio",
      title: "Open Studio",
    };
    const { container, rerender } = render(<LoginPanel {...props} backgroundMotion="float" />);
    const artwork = container.querySelector('[data-background-effect="orbs"]');
    expect(artwork?.closest('[data-login-background="float"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );

    rerender(<LoginPanel {...props} backgroundMotion="static" />);
    expect(container.querySelector('[data-background-effect="orbs"]')).toBe(artwork);
    expect(artwork?.closest('[data-login-background="static"]')).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Open Studio" })).toBeTruthy();
    expect(screen.getByLabelText("Password")).toBeTruthy();
  });

  it("posts to the session endpoint before hydration without putting credentials in the URL", () => {
    const markup = renderToStaticMarkup(
      <LoginPanel
        description="Sign in"
        googleAction="/fitness/google"
        sessionEndpoint="/fitness/session"
        successPath="/fitness"
        title="Fitness"
      />,
    );
    const page = new DOMParser().parseFromString(markup, "text/html");
    const form = page.querySelector('input[name="password"]')?.closest("form");
    expect(form?.method).toBe("post");
    expect(form?.getAttribute("action")).toBe("/fitness/session");
  });

  it("submits password credentials to the configured app and retains an accessible error", async () => {
    const fetcher = vi.fn().mockResolvedValue({
      json: async () => ({ error: "Check your fitness account" }),
      ok: false,
    });
    vi.stubGlobal("fetch", fetcher);
    render(
      <LoginPanel
        description="Sign in"
        googleAction="/fitness/google"
        sessionEndpoint="/fitness/session"
        successPath="/fitness"
        title="Fitness"
      />,
    );
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "synthetic" },
    });
    fireEvent.submit(screen.getByLabelText("Password").closest("form") as HTMLFormElement);
    expect((await screen.findByRole("alert")).textContent).toBe("Check your fitness account");
    expect(fetcher).toHaveBeenCalledWith(
      "/fitness/session",
      expect.objectContaining({ headers: { "Content-Type": "application/json" }, method: "POST" }),
    );
  });

  const props = {
    description: "Sign in",
    sessionEndpoint: "/session",
    successPath: "/studio",
    title: "Open Studio",
  };

  function submit() {
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "test@example.com" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "synthetic" } });
    fireEvent.submit(screen.getByLabelText("Password").closest("form") as HTMLFormElement);
  }

  it("shows its own failure message when the server does not answer with JSON", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        json: async () => {
          throw new SyntaxError("Unexpected token <");
        },
        ok: false,
      }),
    );
    render(<LoginPanel {...props} />);
    submit();
    expect((await screen.findByRole("alert")).textContent).toBe("Could not sign in.");
    expect(screen.getByLabelText("Email").getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByLabelText("Password").getAttribute("aria-invalid")).toBe("true");
  });

  it("stays busy after a successful sign-in while the next page loads", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ json: async () => ({}), ok: true }));
    // jsdom only navigates by fragment, which is enough to see the redirect happen.
    render(<LoginPanel {...props} successPath="#signed-in" />);
    submit();
    await vi.waitFor(() => expect(window.location.hash).toBe("#signed-in"));
    await act(async () => {});
    expect(screen.getByRole("button", { name: "Signing in…" }).hasAttribute("disabled")).toBe(true);
  });

  it("explains an incomplete email address and does not send it", () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    render(<LoginPanel {...props} />);
    const email = screen.getByLabelText("Email");
    fireEvent.change(email, { target: { value: "name@host" } });
    fireEvent.submit(email.closest("form") as HTMLFormElement);
    expect(screen.getByRole("alert").textContent).toContain("Enter a valid email address.");
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(fetcher).not.toHaveBeenCalled();
    fireEvent.change(email, { target: { value: "name@host.com" } });
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("places the notice below the card, not inside it", () => {
    render(<LoginPanel {...props} brand="Mystudio" notice={<p>Review our policies.</p>} />);
    const notice = screen.getByText("Review our policies.");
    expect(notice.closest('[data-slot="card"]')).toBeNull();
  });

  it("leaves the brand row to a host that has its own header", () => {
    const { container } = render(<LoginPanel {...props} brand="Mystudio" showBrandRow={false} />);
    expect(container.querySelector(".login-brand")).toBeNull();
    expect(container.querySelector(".login-visual")).not.toBeNull();
  });

  it("draws decorative light layers behind the branded sign-in", () => {
    const { container } = render(<LoginPanel {...props} brand="Mystudio" />);

    for (const kind of ["grain", "fold", "orbit", "mesh"]) {
      const light = container.querySelector(`[data-light="${kind}"]`);
      expect(light?.getAttribute("aria-hidden"), kind).toBe("true");
    }
  });
});
