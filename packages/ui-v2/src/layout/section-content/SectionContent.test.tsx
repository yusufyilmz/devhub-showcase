// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SectionContent } from "./SectionContent";

describe("SectionContent", () => {
  afterEach(cleanup);

  it("stacks its blocks in order with the section gap", () => {
    render(
      <SectionContent>
        <p>First block</p>
        <p>Second block</p>
      </SectionContent>,
    );
    const first = screen.getByText("First block");
    const wrapper = first.parentElement as HTMLElement;
    expect(wrapper.className).toContain("flex-col");
    expect(wrapper.className).toContain("gap-xl");
    expect(wrapper.children[1]?.textContent).toBe("Second block");
  });

  it("passes through additional attributes", () => {
    render(<SectionContent aria-label="Body" data-testid="body" />);
    expect(screen.getByTestId("body").getAttribute("aria-label")).toBe("Body");
  });
});
