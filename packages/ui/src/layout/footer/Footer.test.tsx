// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Footer } from "./Footer";

describe("Footer", () => {
  afterEach(cleanup);

  it("renders a contentinfo landmark with the copyright text", () => {
    render(<Footer copyright="© 2026 Fictional Studio" />);
    const footer = screen.getByRole("contentinfo");
    expect(footer.dataset.viewport).toBe("desktop");
    expect(screen.getByText("© 2026 Fictional Studio")).toBeTruthy();
  });

  it("separates the brand row from the settings row with a decorative divider", () => {
    const { container } = render(
      <Footer
        brand={<span>Brand</span>}
        copyright="© 2026"
        settings={<button type="button">EN</button>}
      />,
    );
    const rule = container.querySelector("hr");
    expect(rule?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("button", { name: "EN" })).toBeTruthy();
  });

  it("omits the divider when only one row has content", () => {
    const { container } = render(<Footer copyright="© 2026" />);
    expect(container.querySelector("hr")).toBeNull();
  });

  it("stacks rows on mobile", () => {
    const { container } = render(<Footer brand={<span>Brand</span>} viewport="mobile" />);
    expect((container.firstElementChild as HTMLElement).dataset.viewport).toBe("mobile");
    const row = container.querySelector("footer > div") as HTMLElement;
    expect(row.className).toContain("flex-col");
  });

  it("sits on the page background and orders copyright before settings on desktop only", () => {
    const { container, rerender } = render(
      <Footer copyright="© 2026" settings={<button type="button">Theme</button>} />,
    );
    const footer = screen.getByRole("contentinfo");
    expect(footer.className).not.toContain("border");
    const row = () => container.querySelector("footer > div") as HTMLElement;
    expect(row().firstElementChild?.textContent).toBe("© 2026");
    rerender(
      <Footer
        copyright="© 2026"
        settings={<button type="button">Theme</button>}
        viewport="mobile"
      />,
    );
    expect(row().lastElementChild?.textContent).toBe("© 2026");
  });
});
