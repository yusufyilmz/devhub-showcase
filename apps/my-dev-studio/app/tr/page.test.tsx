// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ action: vi.fn(), example: vi.fn(), session: vi.fn() }));
vi.mock("@/services/home/get-home-links", () => ({
  getHomeAction: mocks.action,
  getHomeExample: mocks.example,
  getHomeSession: mocks.session,
}));

vi.mock("@/services/pageforge/builder-access", () => ({ isPageForgeEnabled: () => true }));
vi.mock("@/services/jobs/get-config", () => ({ jobAlertConfig: () => null }));

import Page from "./page";

describe("Turkish HomePage", () => {
  beforeEach(() => {
    const guest = { href: "/login", label: "Create your portfolio", signedIn: false };
    mocks.action.mockResolvedValue(guest);
    mocks.example.mockResolvedValue("/yusufyilmz");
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

  it("renders the homepage copy in Turkish and links the switcher back to English", async () => {
    render(await Page());
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("Kendine");
    for (const link of screen.getAllByRole("link", { name: /^(Sayfa oluştur|Web siteni oluştur)/ }))
      expect(link.getAttribute("href")).toBe("/studio/sites/new");
    expect(screen.getByRole("heading", { name: /Farklı fikirler/ })).toBeTruthy();
    expect(screen.getByRole("link", { name: "İçeriğe geç" }).getAttribute("href")).toBe(
      "#home-content",
    );
    const language = screen.getByRole("button", { name: "Dili değiştir" });
    expect(language.textContent?.toLowerCase()).toContain("tr");
    fireEvent.pointerDown(language, { button: 0, ctrlKey: false, pointerType: "mouse" });
    expect(screen.getByRole("menuitem", { name: /English/ }).getAttribute("href")).toBe("/");
    expect(screen.queryByText("Make a space")).toBeNull();
  });
});
