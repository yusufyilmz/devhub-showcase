// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ItemContent } from "./ItemContent";

describe("ItemContent", () => {
  afterEach(cleanup);

  it("splits the body on blank lines into paragraphs", () => {
    const { container } = render(<ItemContent body={"First paragraph.\n\nSecond paragraph."} />);

    expect(container.querySelectorAll("p")).toHaveLength(2);
    expect(screen.getByText("Second paragraph.")).toBeTruthy();
  });

  it("omits value, period and details when they are not supplied", () => {
    const { container } = render(<ItemContent body="Only a body." />);

    expect(container.querySelector("ul")).toBeNull();
    expect(container.querySelectorAll("p")).toHaveLength(1);
  });

  it("renders value, period and details in order", () => {
    render(
      <ItemContent
        body="Body."
        details={["Launch", "Handover"]}
        period="2025 — present"
        value="Design systems"
      />,
    );

    expect(screen.getByText("Design systems")).toBeTruthy();
    expect(screen.getByText("2025 — present")).toBeTruthy();
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Launch",
      "Handover",
    ]);
  });

  it("renders the link only for a safe URL", () => {
    // biome-ignore lint/security/noScriptUrl: the test checks that unsafe schemes are dropped.
    const { rerender } = render(<ItemContent body="Body." href="javascript:alert(1)" />);
    expect(screen.queryByRole("link")).toBeNull();

    rerender(<ItemContent body="Body." href="https://example.com/case" />);
    expect(screen.getByRole("link", { name: "Read more" }).getAttribute("href")).toBe(
      "https://example.com/case",
    );
  });
});
