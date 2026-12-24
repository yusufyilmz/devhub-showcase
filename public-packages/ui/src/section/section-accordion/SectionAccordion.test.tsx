// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { research } from "../SectionViews.fixtures";
import { SectionAccordion } from "./SectionAccordion";

describe("SectionAccordion", () => {
  afterEach(cleanup);

  it("preserves the selected disclosure and lets the visitor close it", () => {
    render(<SectionAccordion {...research} defaultOpenItemId="prototypes" />);
    const item = screen.getByText("Prototypes");
    expect(item.closest("details")?.open).toBe(true);
    expect(screen.getByText("Interviews").closest("details")?.open).toBe(false);
    fireEvent.click(item);
    expect(item.closest("details")?.open).toBe(false);
  });
});
