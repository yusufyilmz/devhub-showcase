// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PageMain } from "./index";

describe("PageMain", () => {
  afterEach(cleanup);

  it("is a main landmark that a skip link can focus", () => {
    render(<PageMain id="content">Body</PageMain>);
    const main = screen.getByRole("main");
    main.focus();
    expect(main.id).toBe("content");
    expect(document.activeElement).toBe(main);
  });

  it("draws no background unless one is given", () => {
    const { container } = render(<PageMain>Body</PageMain>);
    expect(container.querySelector("[data-page-background]")).toBeNull();
  });

  it("keeps a page background out of the content column and the accessibility tree", () => {
    const { container } = render(<PageMain background={{ effect: "aurora" }}>Body</PageMain>);
    const layer = container.querySelector("[data-page-background]");
    expect(layer?.getAttribute("aria-hidden")).toBe("true");
    expect(layer?.getAttribute("data-effect")).toBe("aurora");
    expect(screen.getByRole("main").contains(layer)).toBe(false);
  });
});
