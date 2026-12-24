// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { pageForgeStarters } from "../../catalog/templates/templates";
import { MakeItYours } from "./MakeItYours";
import type { StarterApplyIssue } from "./StarterApplyForm";

function issueAction(issue: StarterApplyIssue) {
  return vi.fn<(previous: StarterApplyIssue | null, form: FormData) => Promise<StarterApplyIssue>>(
    async () => issue,
  );
}

const starter = pageForgeStarters.find(({ id }) => id === "editorial-portfolio");
const requestId = "10000000-0000-4000-8000-000000000008";
const backHref = "/studio/sites/new?editor=simple";

function renderScreen(
  action: (previous: StarterApplyIssue | null, form: FormData) => Promise<StarterApplyIssue>,
) {
  if (!starter) throw new Error("starter missing");
  return render(
    <MakeItYours action={action} backHref={backHref} requestId={requestId} starter={starter} />,
  );
}

describe("MakeItYours", () => {
  afterEach(cleanup);

  it("keeps the homepage on and sends the look, pages and the simple editor flag", async () => {
    const action = issueAction("save");
    renderScreen(action);
    const home = screen.getByRole("switch", { name: "Home" });
    expect((home as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: "Calm" }));
    fireEvent.click(screen.getByRole("switch", { name: "Writing" }));
    fireEvent.click(screen.getByRole("button", { name: "Create private draft" }));
    await vi.waitFor(() => expect(action).toHaveBeenCalledTimes(1));
    const form = action.mock.calls[0]?.[1] as FormData;
    expect(form.get("requestId")).toBe(requestId);
    expect(form.get("editor")).toBe("simple");
    expect(form.get("look")).toBe("calm");
    expect(form.get("home")).toBe(starter?.pages[0]?.key);
    expect(form.getAll("page")).toContain("writing");
  });

  it("explains a failed draft without losing the chosen look", async () => {
    const action = issueAction("duplicate");
    renderScreen(action);
    fireEvent.click(screen.getByRole("radio", { name: "Violet" }));
    fireEvent.click(screen.getByRole("button", { name: "Create private draft" }));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.getByText(/handle is already taken/)).toBeTruthy();
    expect(screen.getByRole("radio", { name: "Violet" }).getAttribute("aria-checked")).toBe("true");
  });

  it("opens the phone preview on a phone-width screen", () => {
    const original = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      addEventListener: vi.fn(),
      matches: query === "(max-width: 639px)",
      media: query,
      removeEventListener: vi.fn(),
    })) as unknown as typeof window.matchMedia;
    try {
      renderScreen(issueAction("save"));
      expect(screen.getByRole("button", { name: "Phone" }).getAttribute("aria-pressed")).toBe(
        "true",
      );
    } finally {
      window.matchMedia = original;
    }
  });

  it("links back to the first step of the simple editor", () => {
    renderScreen(issueAction("save"));
    expect(screen.getByRole("link", { name: "Back" }).getAttribute("href")).toBe(backHref);
  });

  it("gives each look a swatch in its own colour", () => {
    renderScreen(issueAction("save"));
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(5);
    const brands = radios.map((radio) =>
      radio.parentElement?.querySelector("[data-brand]")?.getAttribute("data-brand"),
    );
    expect(new Set(brands).size).toBe(5);
    expect(brands.every(Boolean)).toBe(true);
  });

  it("sends the chosen look to the live preview", () => {
    renderScreen(issueAction("save"));
    const preview = screen.getByRole("region", { name: "Draft preview" });
    expect(preview.querySelector("[data-brand='copper']")).not.toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Calm" }));
    expect(preview.querySelector("[data-brand='aqua']")).not.toBeNull();
    expect(preview.querySelector("[data-brand='copper']")).toBeNull();
  });

  it("adds and removes a page from the preview menu as it is switched", () => {
    renderScreen(issueAction("save"));
    const menu = () =>
      screen.getByRole("region", { name: "Draft preview" }).querySelector('nav[aria-label="Site"]')
        ?.textContent;
    const before = menu();
    fireEvent.click(screen.getByRole("switch", { name: "Writing" }));
    expect(menu()).not.toBe(before);
    expect(menu()?.includes("Writing")).toBe(!before?.includes("Writing"));
    fireEvent.click(screen.getByRole("switch", { name: "Writing" }));
    expect(menu()).toBe(before);
  });

  it("shows the entered site name in the preview header", () => {
    renderScreen(issueAction("save"));
    fireEvent.change(screen.getByRole("textbox", { name: "Site name" }), {
      target: { value: "Fictional Field Notes" },
    });
    const preview = screen.getByRole("region", { name: "Draft preview" });
    expect(preview.querySelector("[data-starter-preview] header")?.textContent).toContain(
      "Fictional Field Notes",
    );
  });

  it("narrows the preview frame to a phone width for the phone view", () => {
    renderScreen(issueAction("save"));
    const frame = () =>
      screen
        .getByRole("region", { name: "Draft preview" })
        .querySelector<HTMLElement>("[data-starter-preview]");
    expect(frame()?.style.maxWidth).toBe("");
    fireEvent.click(screen.getByRole("button", { name: "Phone" }));
    expect(frame()?.style.maxWidth).toBe("390px");
  });
});
