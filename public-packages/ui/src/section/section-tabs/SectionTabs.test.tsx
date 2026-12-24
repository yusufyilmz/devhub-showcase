// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { research } from "../SectionViews.fixtures";
import { SectionTabs } from "./SectionTabs";

describe("SectionTabs", () => {
  afterEach(cleanup);

  it("moves focus with selection and falls back when the active item is removed", async () => {
    const { rerender } = render(<SectionTabs {...research} sectionId="research" />);
    const first = screen.getByRole("tab", { name: "Interviews" });
    expect(screen.getByRole("region", { name: research.label }).id).toBe("research");
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowLeft" });
    const last = screen.getByRole("tab", { name: "Results" });
    await waitFor(() => expect(document.activeElement).toBe(last));
    expect(screen.getByRole("tabpanel", { name: "Results" }).id).toBe(
      last.getAttribute("aria-controls"),
    );
    rerender(<SectionTabs {...research} items={research.items.slice(0, 2)} />);
    expect(first.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel", { name: "Interviews" })).toBeTruthy();
  });
});
