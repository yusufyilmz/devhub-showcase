// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { siteFixtures } from "../../__mocks__/site.fixtures";
import { SiteMockup } from "./SiteMockup";

describe("SiteMockup", () => {
  afterEach(cleanup);

  it.each(Object.values(siteFixtures))("paints the $kind site with its theme", (site) => {
    const { container } = render(<SiteMockup site={site} />);
    const frame = container.firstElementChild as HTMLElement;
    expect(frame.dataset.site).toBe(site.kind);
    expect(frame.dataset.portfolioTheme).toBe(site.theme);
    expect(frame.dataset.previewAccent).toBe(site.accent);
    expect(frame.getAttribute("aria-hidden")).toBe("true");
    expect(frame.textContent).toContain(site.headline);
  });

  it("drops the outer border only for a large portfolio", () => {
    const { container, rerender } = render(
      <SiteMockup site={siteFixtures.portfolio} size="large" />,
    );
    expect(container.firstElementChild?.className).toContain("site-mockup-flush");
    rerender(<SiteMockup site={siteFixtures.shop} size="large" />);
    expect(container.firstElementChild?.className).not.toContain("site-mockup-flush");
  });
});
