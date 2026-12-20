// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Badge } from "./Badge";

describe("Badge", () => {
  afterEach(cleanup);

  it("renders its label as plain text", () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText("New").getAttribute("data-slot")).toBe("badge");
  });

  it("exposes the chosen variant as a data attribute", () => {
    render(<Badge variant="destructive">Failed</Badge>);
    expect(screen.getByText("Failed").getAttribute("data-variant")).toBe("destructive");
  });

  it("defaults to the default variant", () => {
    render(<Badge>Default</Badge>);
    expect(screen.getByText("Default").getAttribute("data-variant")).toBe("default");
  });
});
