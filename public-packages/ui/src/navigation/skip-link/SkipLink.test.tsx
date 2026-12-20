// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SkipLink } from "./SkipLink";

describe("SkipLink", () => {
  afterEach(cleanup);

  it("targets the main content by default and keeps a custom target", () => {
    const { unmount } = render(<SkipLink />);
    const link = screen.getByRole("link", { name: "Skip to content" });
    expect(link.getAttribute("href")).toBe("#main-content");
    unmount();

    render(<SkipLink href="#reviews">Skip to reviews</SkipLink>);
    expect(screen.getByRole("link", { name: "Skip to reviews" }).getAttribute("href")).toBe(
      "#reviews",
    );
  });
});
