// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Divider } from "./Divider";

describe("Divider", () => {
  afterEach(cleanup);

  it("renders a horizontal rule that is announced by default", () => {
    const { container } = render(<Divider />);
    const rule = container.querySelector("hr");
    expect(rule).not.toBeNull();
    expect(rule?.getAttribute("aria-hidden")).toBeNull();
  });

  it("hides a decorative rule from assistive technology", () => {
    const { container } = render(<Divider className="my-4" decorative />);
    const rule = container.querySelector("hr");
    expect(rule?.getAttribute("aria-hidden")).toBe("true");
    expect(rule?.className).toContain("my-4");
  });
});
