// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  action: vi.fn(),
  enabled: vi.fn(),
  example: vi.fn(),
  session: vi.fn(),
}));
vi.mock("@/services/home/get-home-links", () => ({
  getHomeAction: mocks.action,
  getHomeExample: mocks.example,
  getHomeSession: mocks.session,
}));
vi.mock("@/services/pageforge/builder-access", () => ({ isPageForgeEnabled: mocks.enabled }));
vi.mock("@/services/jobs/get-config", () => ({ jobAlertConfig: () => null }));

import Page from "./page";

const guest = { href: "/login", label: "Create your portfolio", signedIn: false };
const hrefs = (name: RegExp) =>
  screen.getAllByRole("link", { name }).map((link) => link.getAttribute("href"));

describe("HomePage", () => {
  beforeEach(() => {
    mocks.enabled.mockReturnValue(true);
    mocks.action.mockResolvedValue(guest);
    mocks.example.mockResolvedValue(null);
    mocks.session.mockResolvedValue({ action: guest, client: null });
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows the V12 sections in order and starts creation from Create page", async () => {
    const { container } = render(await Page());
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("Make something");
    const ids = [...container.querySelectorAll("main section[id]")].map(({ id }) => id);
    const order = ["examples", "features", "themes", "section-library", "questions"];
    expect(ids.filter((id) => order.includes(id))).toEqual(order);
    expect(new Set(hrefs(/^Create a page/))).toEqual(new Set(["/studio/sites/new"]));
    expect(screen.getByRole("main").id).toBe("home-content");
  });

  it("links each miniature site to its sample or matching starter", async () => {
    render(await Page());
    const examples = screen.getByRole("region", { name: /Different ideas/ });
    const links = within(examples).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/studio/sites/templates?starter=restaurant-menu",
      "/portfolios/examples/maya-chen",
      "/studio/sites/templates",
      "/studio/sites/templates?starter=showroom",
      "/studio/sites/templates?starter=service-event",
    ]);
  });

  it("keeps Open Studio for a signed-in owner", async () => {
    mocks.action.mockResolvedValue({ href: "/alice/edit", label: "x", signedIn: true });
    render(await Page());
    expect(hrefs(/Open your studio/)).toContain("/alice/edit");
    expect(hrefs(/^Create a page/)).toContain("/studio/sites/new");
  });

  it("shows only portfolio entry points when PageForge is unavailable", async () => {
    mocks.enabled.mockReturnValue(false);
    render(await Page());
    expect(
      screen.queryByRole("link", { name: /^Create a page|PageForge|Open template/ }),
    ).toBeNull();
    expect(new Set(hrefs(/Create your portfolio/))).toEqual(new Set(["/login"]));
    const examples = screen.getByRole("region", { name: /Different ideas/ });
    expect(within(examples).getAllByRole("link")).toHaveLength(1);
  });

  it("carries the chosen demo theme into the section explorer", async () => {
    const { container } = render(await Page());
    fireEvent.click(screen.getByRole("button", { name: "Preview the Paper theme" }));
    const frames = [...container.querySelectorAll("#section-library [data-portfolio-theme]")];
    expect(frames.length).toBeGreaterThan(0);
    for (const frame of frames) expect(frame.getAttribute("data-portfolio-theme")).toBe("paper");
  });
});
