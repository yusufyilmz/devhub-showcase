import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getMessages } from "@shared/i18n";

import { SitePreview, siteLooks } from "./site-preview";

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
});
