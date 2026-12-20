// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Pagination } from "./Pagination";

describe("Pagination", () => {
  afterEach(cleanup);

  it("marks the current page and moves to the next one", () => {
    const onPageChange = vi.fn();
    render(<Pagination onPageChange={onPageChange} page={3} pageCount={12} />);

    expect(screen.getByRole("button", { name: "3" }).getAttribute("aria-current")).toBe("page");
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onPageChange).toHaveBeenCalledWith(4);
  });
});
