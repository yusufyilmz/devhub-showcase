// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Button } from "./Button";

describe("Button", () => {
  afterEach(cleanup);
  it("styles the slotted link itself without nesting interactive controls", () => {
    render(
      <Button asChild variant="outline">
        <a href="/demo">View work</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "View work" });
    expect(link.dataset.slot).toBe("button");
    expect(screen.queryByRole("button")).toBeNull();
  });
});
