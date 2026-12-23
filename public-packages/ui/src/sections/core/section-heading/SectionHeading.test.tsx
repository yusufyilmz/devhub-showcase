// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SectionHeading } from "./SectionHeading";

describe("SectionHeading", () => {
  afterEach(cleanup);

  it("keeps standard typography as the default without changing heading semantics", () => {
    render(<SectionHeading id="work" level={2} title="Selected work" />);
    expect(screen.getByRole("heading", { level: 2 }).getAttribute("data-heading-variant")).toBe(
      "standard",
    );
  });

  it("opts into display typography independently of the document heading level", () => {
    render(<SectionHeading id="work" level={3} title="Selected work" variant="display" />);
    expect(screen.getByRole("heading", { level: 3 }).getAttribute("data-heading-variant")).toBe(
      "display",
    );
  });

  it("animates the whole title, or only the accent line when there is one", () => {
    const { rerender } = render(
      <SectionHeading id="work" level={2} textEffect="gradient" title="Selected work" />,
    );
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.getAttribute("data-text-effect")).toBe("gradient");
    expect(heading.getAttribute("data-effect-allow-continuous")).toBe("1");

    rerender(
      <SectionHeading
        accent="this year"
        id="work"
        level={2}
        textEffect="gradient"
        title="Selected work"
      />,
    );
    expect(heading.hasAttribute("data-text-effect")).toBe(false);
    expect(screen.getByText("this year").getAttribute("data-text-effect")).toBe("gradient");
  });

  it("keeps the landing accent inside the heading, muted on its own line", () => {
    render(
      <SectionHeading
        accent="in one place"
        description="Build and publish."
        eyebrow="Studio"
        id="work"
        level={2}
        title="Your work"
        variant="landing"
      />,
    );
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.id).toBe("work");
    expect(heading.querySelector("br")).not.toBeNull();
    expect(heading.querySelector("span")?.textContent).toBe("in one place");
    expect(screen.getByText("Build and publish.").tagName).toBe("P");
  });
});
