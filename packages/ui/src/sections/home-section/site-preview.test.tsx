import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getMessages } from "@shared/i18n";

import { SitePreview, siteLooks } from "./site-preview";
import { HomeWebsitesSection } from "./websites";

describe("SitePreview", () => {
  beforeEach(() => {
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
  });
  afterEach(cleanup);

  it("paints each sample site with its own portfolio theme and accent", () => {
    for (const card of getMessages("en").home.homeLanding.websites.cards) {
      const { container, unmount } = render(<SitePreview card={card} />);
      const frame = container.querySelector(".home-site");
      const look = siteLooks[card.id as keyof typeof siteLooks];
      expect(frame?.getAttribute("data-portfolio-theme")).toBe(look.theme);
      expect(frame?.getAttribute("data-preview-accent")).toBe(look.accent);
      expect(frame?.textContent).toContain(card.name);
      unmount();
    }
  });

  it("links only the kinds that have a destination", () => {
    const { container } = render(
      <HomeWebsitesSection hrefs={{ portfolio: "/portfolios/examples/maya-chen" }} />,
    );
    const links = [...container.querySelectorAll("#examples a")];
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/portfolios/examples/maya-chen",
    ]);
    expect(container.querySelectorAll(".home-site")).toHaveLength(5);
  });
});
