// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NotFound } from "./NotFound";

describe("NotFound", () => {
  afterEach(cleanup);

  it("uses a native button for callback navigation", () => {
    const onReturnHome = vi.fn();
    render(<NotFound onReturnHome={onReturnHome} />);

    fireEvent.click(screen.getByRole("button", { name: "Return to website" }));
    expect(onReturnHome).toHaveBeenCalledOnce();
  });

  it("links to the home URL when no callback is supplied", () => {
    render(<NotFound homeHref="/studio" />);

    expect(screen.getByRole("link", { name: "Return to website" }).getAttribute("href")).toBe(
      "/studio",
    );
  });
});
