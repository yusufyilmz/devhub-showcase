// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import Page from "./page";

vi.mock("@/features/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({}),
}));
vi.mock("@/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));
vi.mock("../actions", () => ({ applyStarter: vi.fn() }));

describe("Studio templates", () => {
  afterEach(cleanup);
  it("never substitutes a different starter for a missing selection", async () => {
    render(await Page({ searchParams: Promise.resolve({ starter: "retired-starter" }) }));
    expect(screen.getByRole("alert").textContent).toContain("unavailable");
    expect(screen.queryByRole("textbox", { name: "Site name" })).toBeNull();
    expect(screen.getByRole("link", { name: /template/i }).getAttribute("href")).toBe(
      "/studio/sites/templates",
    );
  });
});
