// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { useThemeStore } from "@shared/runtime/user";

import { PlatformLayout } from "./index";

describe("PlatformLayout", () => {
  afterEach(() => {
    cleanup();
    useThemeStore.setState({ activeMode: null });
  });

  it("keeps the home anchors, guest destinations and one skip target", () => {
    render(
      <PlatformLayout contentId="home-content" createHref="/studio/sites/new" homePage>
        Home
      </PlatformLayout>,
    );
    expect(screen.getByRole("main").id).toBe("home-content");
    expect(screen.getByRole("link", { name: "Skip to content" }).getAttribute("href")).toBe(
      "#home-content",
    );
    const header = within(screen.getByRole("banner"));
    expect(header.getByRole("link", { name: "Sign in" }).getAttribute("href")).toBe("/login");
    expect(header.getAllByRole("listitem").map((item) => item.querySelector("a")?.hash)).toEqual([
      "#examples",
      "#start",
      "#features",
      "#themes",
      "#section-library",
      "#questions",
    ]);
    const footer = screen.getByRole("contentinfo");
    for (const href of ["/studio/sites/new", "/auth/privacy", "/auth/terms", "/studio/billing"])
      expect(footer.querySelector(`a[href="${href}"]`)).toBeTruthy();
    fireEvent.click(within(footer).getByRole("button", { name: "Light" }));
    expect(useThemeStore.getState().activeMode).toBe("light");
  });

  it("links back to the localized home and respects signed-in destinations", () => {
    render(
      <PlatformLayout
        accountMenu={<button type="button">Account</button>}
        action={{ href: "/avery/edit", signedIn: true }}
        locale="tr"
      >
        Legal
      </PlatformLayout>,
    );
    const header = screen.getByRole("banner");
    expect(header.querySelector('a[href="/tr#examples"]')).toBeTruthy();
    expect(header.querySelector('a[href="/avery/edit"]')).toBeTruthy();
    expect(screen.getByRole("button", { name: "Account" })).toBeTruthy();
    expect(screen.getByRole("contentinfo").querySelector('a[href="/avery/edit"]')).toBeTruthy();
  });
});
