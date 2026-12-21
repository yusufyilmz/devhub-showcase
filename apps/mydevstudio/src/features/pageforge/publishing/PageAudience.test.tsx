// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PageAudience } from "./PageAudience";

const props = {
  audience: "private" as const,
  home: false,
  inMenu: true,
  livePath: "/olive/team",
  liveTitle: "Team",
  locale: "en" as const,
  pageId: "team",
  save: vi.fn(),
  siteId: "olive",
  title: "Our team",
  token: "1".repeat(32),
};
describe("Page audience", () => {
  afterEach(cleanup);
  it("compares the live page with the next release and separates menu visibility", () => {
    render(<PageAudience {...props} />);
    expect(screen.getByText("Live now · Public")).toBeTruthy();
    expect(screen.getByText("After publishing · Private")).toBeTruthy();
    const button = screen.getByRole("button", { name: /^Public ·/ });
    fireEvent.click(button);
    expect(button.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("After publishing · Public")).toBeTruthy();
    expect(screen.getByText("Live now · Public")).toBeTruthy();
    const form = screen.getByRole("button", { name: "Save visibility change" }).closest("form");
    if (!form) throw new Error("Missing form");
    expect(new FormData(form).get("audience")).toBe("public");
    expect(screen.getByRole("link", { name: "Open page preview" }).getAttribute("href")).toBe(
      "/studio/sites/olive/pages/team/preview",
    );
  });
  it("offers a replacement homepage and a release review if Home is private", () => {
    render(<PageAudience {...props} home result="stale" />);
    expect(screen.getByRole("alert").textContent).toContain("changed");
    expect(screen.getByRole("link", { name: "Choose another homepage" }).getAttribute("href")).toBe(
      "/studio/sites/olive#settings",
    );
    expect(screen.getByRole("link", { name: "Review publication" }).getAttribute("href")).toBe(
      "/studio/sites/olive/release",
    );
  });
});
