// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SectionFooter } from "./SectionFooter";

describe("SectionFooter", () => {
  afterEach(cleanup);

  it("renders a footer landmark with a decorative divider by default", () => {
    const { container } = render(<SectionFooter supportingText="Get in touch." />);
    const footer = container.querySelector("footer");
    expect(footer).not.toBeNull();
    expect(footer?.querySelector("hr")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("hides the divider when showDivider is false", () => {
    const { container } = render(<SectionFooter showDivider={false} supportingText="Hi" />);
    expect(container.querySelector("hr")).toBeNull();
  });

  it("renders supporting text and actions in order", () => {
    render(
      <SectionFooter
        actions={<a href="/contact">Contact</a>}
        supportingText="Have something in mind?"
      />,
    );
    const text = screen.getByText("Have something in mind?");
    const link = screen.getByRole("link", { name: "Contact" });
    expect(text.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("renders links below the supporting row", () => {
    render(
      <SectionFooter
        links={<nav aria-label="Related">Related links</nav>}
        supportingText="Next steps"
      />,
    );
    expect(screen.getByRole("navigation", { name: "Related" })).toBeTruthy();
  });
});
