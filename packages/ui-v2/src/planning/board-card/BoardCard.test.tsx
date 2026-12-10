// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { BoardCard } from "./BoardCard";

describe("BoardCard", () => {
  afterEach(cleanup);

  it("shows the title and meta and reports its state", () => {
    render(<BoardCard meta="Due Friday" state="focused" title="Confirm Friday booking" />);
    const card = screen.getByRole("article");
    expect(screen.getByText("Confirm Friday booking")).toBeTruthy();
    expect(screen.getByText("Due Friday")).toBeTruthy();
    expect(card.getAttribute("data-state")).toBe("focused");
    expect(card.className).toContain("border-ring");
  });

  it("marks a moving card without fading its text", () => {
    render(<BoardCard state="moving" title="Confirm Friday booking" />);
    const card = screen.getByRole("article");
    expect(card.className).toContain("border-dashed");
    expect(card.className).not.toMatch(/opacity-\d/);
  });
});
