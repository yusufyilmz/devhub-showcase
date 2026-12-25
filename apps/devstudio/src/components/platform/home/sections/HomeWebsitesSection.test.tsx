// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getMessages } from "@internal/config/i18n";

import { siteLooks } from "@/lib/platform/home/sections/example-sites";

import { HomeWebsitesSection } from "./HomeWebsitesSection";

describe("HomeWebsitesSection", () => {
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
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("paints each sample site with its own portfolio theme and accent", () => {
    const { container } = render(<HomeWebsitesSection hrefs={{}} />);
    for (const card of getMessages("en").home.homeLanding.websites.cards) {
      const frame = container.querySelector(`[data-site="${card.id}"]`);
      const look = siteLooks[card.id as keyof typeof siteLooks];
      expect(frame?.getAttribute("data-portfolio-theme")).toBe(look.theme);
      expect(frame?.getAttribute("data-preview-accent")).toBe(look.accent);
      expect(frame?.textContent).toContain(card.name);
    }
  });

  it("links only previews that have a destination", () => {
    const destination = "/portfolios/examples/maya-chen";
    const { cards, preview } = getMessages("en").home.homeLanding.websites;
    render(<HomeWebsitesSection hrefs={{ portfolio: destination }} />);

    for (const card of cards) {
      fireEvent.click(
        screen.getByRole("button", { name: `${preview}: ${card.label}, ${card.name}` }),
      );
      const dialog = within(screen.getByRole("dialog", { name: card.name }));
      const links = dialog.queryAllByRole("link").map((link) => link.getAttribute("href"));
      expect(links).toEqual(card.id === "portfolio" ? [destination] : []);
      fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    }
  });
});
