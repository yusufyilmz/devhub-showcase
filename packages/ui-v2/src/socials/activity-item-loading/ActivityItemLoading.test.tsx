// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ActivityItemLoading } from "./ActivityItemLoading";

describe("ActivityItemLoading", () => {
  afterEach(cleanup);

  it("announces the loading state politely with a default label", () => {
    render(<ActivityItemLoading />);
    const status = screen.getByRole("status");
    expect(status.getAttribute("aria-label")).toBe("Loading activity");
    expect(status.getAttribute("aria-live")).toBeNull();
  });

  it("uses a custom label when one is given", () => {
    render(<ActivityItemLoading label="Loading notifications" />);
    expect(screen.getByRole("status").getAttribute("aria-label")).toBe("Loading notifications");
  });

  it("hides the placeholder shapes from assistive tech", () => {
    const { container } = render(<ActivityItemLoading />);
    const shapes = container.querySelectorAll('[data-slot="skeleton"]');
    expect(shapes.length).toBe(3);
    for (const shape of shapes) {
      expect(shape.getAttribute("aria-hidden")).toBe("true");
    }
  });
});
