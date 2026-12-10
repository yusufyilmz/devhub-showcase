// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Separator } from "./Separator";

describe("Separator", () => {
  afterEach(cleanup);

  it("is decorative by default and exposes no separator role", () => {
    const { container } = render(<Separator />);
    const element = container.firstElementChild as HTMLElement;
    expect(element.getAttribute("role")).toBe("none");
    expect(screen.queryByRole("separator")).toBeNull();
  });

  it("exposes a horizontal separator when it is not decorative", () => {
    render(<Separator decorative={false} />);
    const separator = screen.getByRole("separator");
    expect(separator.getAttribute("aria-orientation")).toBeNull();
    expect(separator.dataset.orientation).toBe("horizontal");
  });

  it("marks a vertical separator with its orientation", () => {
    render(<Separator decorative={false} orientation="vertical" />);
    const separator = screen.getByRole("separator");
    expect(separator.getAttribute("aria-orientation")).toBe("vertical");
    expect(separator.className).toContain("w-px");
  });
});
