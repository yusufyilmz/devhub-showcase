// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PageHeading } from "./PageHeading";

describe("PageHeading", () => {
  afterEach(cleanup);

  it("leaves the title plain by default", () => {
    render(<PageHeading heading={{ title: "Selected work" }} />);
    expect(screen.getByRole("heading").hasAttribute("data-text-effect")).toBe(false);
  });

  it("animates the whole title, or only the accent line when there is one", () => {
    const { rerender } = render(
      <PageHeading heading={{ title: "Selected work" }} textEffect="gradient" />,
    );
    expect(screen.getByRole("heading").getAttribute("data-text-effect")).toBe("gradient");

    rerender(
      <PageHeading
        heading={{ accent: "this year", title: "Selected work" }}
        textEffect="gradient"
      />,
    );
    expect(screen.getByRole("heading").hasAttribute("data-text-effect")).toBe(false);
    expect(screen.getByText("this year").getAttribute("data-text-effect")).toBe("gradient");
  });
});
