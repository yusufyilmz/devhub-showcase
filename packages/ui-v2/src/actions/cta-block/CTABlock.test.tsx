// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CTABlock } from "./CTABlock";

describe("CTABlock", () => {
  afterEach(cleanup);

  it("adds the entrance motion only when opted in", () => {
    const name = "Have a project in mind?";
    const { rerender } = render(<CTABlock headingId="cta" title={name} />);
    expect(screen.getByRole("region", { name }).classList.contains("motion-reveal")).toBe(false);
    rerender(<CTABlock entrance headingId="cta" title={name} />);
    expect(screen.getByRole("region", { name }).classList.contains("motion-reveal")).toBe(true);
  });
});
