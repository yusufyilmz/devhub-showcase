// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  action: vi.fn(),
  enabled: vi.fn(),
  example: vi.fn(),
  session: vi.fn(),
}));
vi.mock("@/features/platform/home/get-home-links", () => ({
  getHomeAction: mocks.action,
  getHomeExample: mocks.example,
  getHomeSession: mocks.session,
}));
vi.mock("@/features/pageforge/access/builder-access", () => ({
  isPageForgeEnabled: mocks.enabled,
}));
vi.mock("@/features/jobs/services/get-config", () => ({ jobAlertConfig: () => null }));
// The homepage DOM tests exercise the rendered server-component slot, not its async lookup.
vi.mock("../../components/account-menu/ProfileMenu", () => ({
  ProfileMenu: () => <button type="button">Profile menu</button>,
}));

import Page from "./page";

const guest = { href: "/login", label: "Create your portfolio", signedIn: false };
const hrefs = (name: RegExp) =>
  screen.getAllByRole("link", { name }).map((link) => link.getAttribute("href"));
const createPageLabel = /^Create (a page|your website)/;

function openExamplePreview(name: RegExp) {
  const examples = within(screen.getByRole("region", { name: /Different ideas/ }));
  fireEvent.click(examples.getByRole("button", { name }));
  return within(screen.getByRole("dialog"));
}

describe("HomePage", () => {
  beforeEach(() => {
    mocks.enabled.mockReturnValue(true);
    mocks.action.mockResolvedValue(guest);
    mocks.example.mockResolvedValue(null);
    mocks.session.mockResolvedValue({ action: guest, isPortfolioAdmin: null });
    class LayoutObserver {
      observe() {}
      disconnect() {}
    }
    vi.stubGlobal("IntersectionObserver", LayoutObserver);
    vi.stubGlobal("ResizeObserver", LayoutObserver);
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows the V12 sections in order and links to the website creation route", async () => {
    const { container } = render(await Page());
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("Make a space");
    const ids = [...container.querySelectorAll("main section[id]")].map(({ id }) => id);
    const order = ["examples", "features", "themes", "section-library", "questions"];
    expect(ids.filter((id) => order.includes(id))).toEqual(order);
    expect(new Set(hrefs(createPageLabel))).toEqual(new Set(["/studio/sites/new"]));
    expect(screen.getByRole("main").id).toBe("home-content");
    expect(screen.queryByRole("button", { name: "Profile menu" })).toBeNull();
  });

  it("links each miniature site to its sample or matching starter", async () => {
    render(await Page());
    for (const [label, href] of [
      [/^Preview: Restaurant/, "/studio/sites/templates?starter=restaurant-menu"],
      [/^Preview: Portfolio/, "/portfolios/examples/maya-chen"],
      [/^Preview: Blog/, "/studio/sites/templates"],
      [/^Preview: Shop/, "/studio/sites/templates?starter=showroom"],
      [/^Preview: Services/, "/studio/sites/templates?starter=service-event"],
    ] as const) {
      const dialog = openExamplePreview(label);
      expect(dialog.getByRole("link").getAttribute("href")).toBe(href);
      fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    }
  });

  it("keeps Open Studio for a signed-in owner", async () => {
    const owner = { href: "/alice/edit", label: "Open your studio", signedIn: true };
    mocks.action.mockResolvedValue(owner);
    mocks.session.mockResolvedValue({ action: owner, isPortfolioAdmin: null });
    render(await Page());
    expect(hrefs(/Open your studio/)).toContain("/alice/edit");
    expect(screen.getByRole("button", { name: "Profile menu" })).toBeTruthy();
    expect(hrefs(createPageLabel)).toContain("/studio/sites/new");
  });

  it("shows only portfolio entry points when PageForge is unavailable", async () => {
    mocks.enabled.mockReturnValue(false);
    render(await Page());
    expect(new Set(hrefs(/^Create your website/))).toEqual(new Set(["/login"]));
    expect(
      screen
        .getAllByRole("link")
        .some((link) => link.getAttribute("href")?.startsWith("/studio/sites")),
    ).toBe(false);
    const restaurant = openExamplePreview(/^Preview: Restaurant/);
    expect(restaurant.queryByRole("link")).toBeNull();
    fireEvent.click(restaurant.getByRole("button", { name: "Close" }));
    const portfolio = openExamplePreview(/^Preview: Portfolio/);
    expect(portfolio.getByRole("link").getAttribute("href")).toBe("/portfolios/examples/maya-chen");
  });

  it("carries the chosen demo theme into the section explorer", async () => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(private readonly callback: IntersectionObserverCallback) {}
        observe() {
          this.callback([{ isIntersecting: true } as IntersectionObserverEntry], this as never);
        }
        disconnect() {}
      },
    );
    const { container } = render(await Page());
    fireEvent.click(screen.getByRole("radio", { name: "Paper" }));
    await waitFor(
      () => {
        const frames = [...container.querySelectorAll("#section-library [data-portfolio-theme]")];
        expect(frames.length).toBeGreaterThan(0);
        for (const frame of frames)
          expect(frame.getAttribute("data-portfolio-theme")).toBe("paper");
      },
      { timeout: 4000 },
    );
  });
});
