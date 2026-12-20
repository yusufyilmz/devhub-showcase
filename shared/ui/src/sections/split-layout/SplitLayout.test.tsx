// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SplitLayout } from "./SplitLayout";

describe("SplitLayout", () => {
  afterEach(cleanup);

  it("keeps the aside before the content in reading order", () => {
    render(
      <SplitLayout aside={<h2>Work</h2>}>
        <p>Case studies</p>
      </SplitLayout>,
    );
    const aside = screen.getByRole("heading", { name: "Work" });
    const content = screen.getByText("Case studies");
    expect(aside.compareDocumentPosition(content) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("moves the aside to the end column visually for aside-right", () => {
    const { container } = render(
      <SplitLayout aside={<h2>Work</h2>} layout="aside-right">
        <p>Case studies</p>
      </SplitLayout>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.dataset.layout).toBe("aside-right");
    expect(container.querySelector("[data-slot='aside']")?.className).toContain("md:order-2");
    expect(container.querySelector("[data-slot='content']")?.className).toContain("md:order-1");
  });

  it("uses a flex column for the stacked layout", () => {
    const { container } = render(
      <SplitLayout layout="stacked">
        <p>Only content</p>
      </SplitLayout>,
    );
    expect((container.firstElementChild as HTMLElement).className).toContain("flex-col");
  });
});
