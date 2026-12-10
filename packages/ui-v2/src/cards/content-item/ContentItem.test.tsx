// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ContentItem } from "./ContentItem";

afterEach(cleanup);

describe("ContentItem", () => {
  it("renders leading, content and actions in order", () => {
    const { container } = render(
      <ContentItem actions={<button type="button">Open</button>} leading={<span>Icon</span>}>
        Summary
      </ContentItem>,
    );
    const slots = Array.from(container.querySelectorAll("[data-slot]")).map((node) =>
      node.getAttribute("data-slot"),
    );
    expect(slots).toEqual([
      "content-item",
      "content-item-leading",
      "content-item-content",
      "content-item-actions",
    ]);
    expect(screen.getByText("Summary")).toBeTruthy();
  });

  it("hides leading and actions when their show flags are false", () => {
    render(
      <ContentItem
        actions={<button type="button">Open</button>}
        leading={<span>Icon</span>}
        showActions={false}
        showLeading={false}
      >
        Summary
      </ContentItem>,
    );
    expect(screen.queryByText("Icon")).toBeNull();
    expect(screen.queryByRole("button", { name: "Open" })).toBeNull();
  });

  it("uses the row layout when requested", () => {
    const { container } = render(<ContentItem layout="row">Summary</ContentItem>);
    expect(container.querySelector("[data-slot='content-item']")?.getAttribute("data-layout")).toBe(
      "row",
    );
  });
});
