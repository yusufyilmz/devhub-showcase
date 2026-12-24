// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PlatformLayout } from "./index";

describe("PlatformLayout", () => {
  afterEach(cleanup);

  it("uses the host's navigation and footer destinations", () => {
    render(
      <PlatformLayout
        action={{ href: "/tr/giris", signedIn: false }}
        footerGroups={[{ links: [{ href: "/tr/terms", label: "Terms" }], title: "Policies" }]}
        homeHref="/tr"
        links={[{ href: "/tr/auctions", label: "Auctions" }]}
      >
        Market
      </PlatformLayout>,
    );
    expect(screen.getByRole("link", { name: "Auctions" }).getAttribute("href")).toBe(
      "/tr/auctions",
    );
    expect(screen.getByRole("link", { name: "Terms" }).getAttribute("href")).toBe("/tr/terms");
    expect(
      document.querySelector('a[href^="/studio"],a[href^="/auth"],a[href="/login"]'),
    ).toBeNull();
  });

  it("keeps the home anchors, guest destinations and one skip target", () => {
    render(
      <PlatformLayout
        action={{ href: "/login", signedIn: false }}
        contentId="home-content"
        createHref="/studio/sites/new"
        footerGroups={[
          {
            links: ["/auth/privacy", "/auth/terms", "/studio/billing"].map((href) => ({
              href,
              label: href,
            })),
            title: "Policies",
          },
        ]}
        footerLanguage={<button type="button">Language</button>}
        links={["examples", "start", "features", "themes", "section-library", "questions"].map(
          (id) => ({ href: `#${id}`, label: id }),
        )}
      >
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
    expect(within(footer).getByRole("button", { name: "Language" })).toBeTruthy();
    fireEvent.click(within(footer).getByRole("button", { name: "Light" }));
    expect(within(footer).getByRole("button", { name: "Light" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
  });

  it("supplies the MyStudio brand and credit around the shared header and footer", () => {
    render(
      <PlatformLayout footerLabels={{ description: "Kendi siteni kur." }} homeHref="/tr">
        Home
      </PlatformLayout>,
    );
    const header = within(screen.getByRole("banner"));
    expect(header.getByRole("link", { name: "MyStudio" }).getAttribute("href")).toBe("/tr");
    const footer = screen.getByRole("contentinfo");
    expect(footer.querySelector('[data-slot="brand"]')?.getAttribute("href")).toBe("/tr");
    expect(footer.textContent).toContain(`© ${new Date().getFullYear()} MyStudio`);
    expect(footer.textContent).toContain("Kendi siteni kur.");
    expect(footer.className).toContain("bg-card");
  });

  it("links back to the localized home and respects signed-in destinations", () => {
    render(
      <PlatformLayout
        accountMenu={<button type="button">Account</button>}
        action={{ href: "/avery/edit", signedIn: true }}
        footerGroups={[
          {
            links: [
              { href: "/tr/privacy", label: "Gizlilik" },
              { href: "/avery/edit", label: "Hesabım" },
            ],
            title: "Hesap",
          },
        ]}
        homeHref="/tr"
        labels={{ skip: "İçeriğe geç" }}
        links={[{ href: "/tr#examples", label: "Örnekler" }]}
      >
        Legal
      </PlatformLayout>,
    );
    const header = screen.getByRole("banner");
    expect(screen.getByRole("link", { name: "İçeriğe geç" })).toBeTruthy();
    expect(within(header).getByRole("link", { name: "Örnekler" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Gizlilik" })).toBeTruthy();
    expect(header.querySelector('a[href="/tr#examples"]')).toBeTruthy();
    expect(header.querySelector('a[href="/avery/edit"]')).toBeTruthy();
    expect(screen.getByRole("button", { name: "Account" })).toBeTruthy();
    expect(screen.getByRole("contentinfo").querySelector('a[href="/avery/edit"]')).toBeTruthy();
  });
});
