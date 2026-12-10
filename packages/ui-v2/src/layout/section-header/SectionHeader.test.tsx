// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SectionHeader } from "./SectionHeader";

describe("SectionHeader", () => {
  afterEach(cleanup);

  it("renders the section heading at the requested level", () => {
    render(<SectionHeader id="work" level={2} title="Selected work" />);
    expect(screen.getByRole("heading", { level: 2, name: "Selected work" })).toBeTruthy();
  });

  it("places actions after the heading", () => {
    render(
      <SectionHeader
        actions={<a href="/projects">All projects</a>}
        id="work"
        level={2}
        title="Selected work"
      />,
    );
    const heading = screen.getByRole("heading", { name: "Selected work" });
    const action = screen.getByRole("link", { name: "All projects" });
    expect(heading.compareDocumentPosition(action) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("omits the action group when no actions are given", () => {
    const { container } = render(<SectionHeader id="work" level={2} title="Selected work" />);
    expect(container.querySelectorAll("a, button")).toHaveLength(0);
  });

  it("reports its arrangement and defaults to stacked", () => {
    const { container, rerender } = render(<SectionHeader id="work" level={2} title="Work" />);
    expect((container.firstElementChild as HTMLElement).dataset.layout).toBe("stacked");
    rerender(<SectionHeader id="work" layout="inline" level={2} title="Work" />);
    expect((container.firstElementChild as HTMLElement).dataset.layout).toBe("inline");
  });
});
