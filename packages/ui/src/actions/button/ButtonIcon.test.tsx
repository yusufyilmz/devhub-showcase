// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Button } from "./Button";

describe("Button icon presentation", () => {
  afterEach(cleanup);

  it("requires an accessible name and keeps a native button", () => {
    render(
      <Button aria-label="Add project" presentation="icon" variant="ghost">
        +
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Add project" });
    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("type")).toBe("button");
  });
});
