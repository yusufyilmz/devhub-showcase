// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { siteFixtures } from "../../displays/site-mockup/fixtures";
import { ShowcaseBlock } from "./ShowcaseBlock";

const labels = { next: "Next", preview: "Preview", previous: "Previous", showSlide: "Show" };
const items = [
  {
    actionLabel: "View portfolio",
    href: "/mira",
    id: "portfolio",
    label: "Portfolio",
    site: siteFixtures.portfolio,
  },
  { actionLabel: "Use template", id: "shop", label: "Shop", site: siteFixtures.shop },
];

describe("ShowcaseBlock", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(private readonly callback: IntersectionObserverCallback) {}
        observe() {
          this.callback([{ isIntersecting: true } as IntersectionObserverEntry], this as never);
        }
        unobserve() {}
        disconnect() {}
      },
    );
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    vi.stubGlobal("matchMedia", () => ({
      addEventListener() {},
      matches: false,
      removeEventListener() {},
    }));
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("previews every slide and links only those with a destination", () => {
    render(<ShowcaseBlock headingId="examples" items={items} labels={labels} title="Examples" />);
    for (const item of items) {
      fireEvent.click(
        screen.getByRole("button", { name: `Preview: ${item.label}, ${item.site.name}` }),
      );
      const dialog = within(screen.getByRole("dialog", { name: item.site.name }));
      expect(dialog.queryAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(
        item.href ? [item.href] : [],
      );
      fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    }
  });
});
