// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Board } from "./Board";

describe("Board", () => {
  afterEach(cleanup);
  it("pairs the optional heading with its separator and preserves column order", () => {
    const view = render(
      <Board heading={{ level: 2, title: "Work" }}>
        <div>A</div>
        <div>B</div>
      </Board>,
    );
    expect(screen.getByRole("region", { name: "Work" }).querySelector("hr")).toBeTruthy();
    expect(screen.getByRole("group", { name: "Board columns" }).textContent).toBe("AB");
    view.rerender(
      <Board label="Roadmap">
        <div>B</div>
      </Board>,
    );
    expect(screen.getByRole("region", { name: "Roadmap" }).querySelector("hr")).toBeNull();
    expect(screen.queryByRole("heading")).toBeNull();
  });
});
