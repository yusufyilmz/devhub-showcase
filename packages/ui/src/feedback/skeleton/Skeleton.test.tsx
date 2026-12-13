// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Skeleton } from "./Skeleton";

describe("Skeleton", () => {
  afterEach(cleanup);

  it("is hidden from assistive technology because the loading message carries the status", () => {
    const { container } = render(<Skeleton />);
    const node = container.querySelector("[data-slot='skeleton']");
    expect(node?.getAttribute("aria-hidden")).toBe("true");
  });

  it("uses the requested shape and the pulse motion class", () => {
    const { container } = render(<Skeleton shape="circle" />);
    const node = container.querySelector("[data-slot='skeleton']");
    expect(node?.getAttribute("data-shape")).toBe("circle");
    expect(node?.classList.contains("motion-pulse")).toBe(true);
  });
});
