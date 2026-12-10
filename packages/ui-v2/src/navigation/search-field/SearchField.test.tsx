// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SearchField } from "./SearchField";

describe("SearchField", () => {
  afterEach(cleanup);

  it("offers a clear action only while the field has a value", () => {
    const onClear = vi.fn();
    const { rerender } = render(
      <SearchField aria-label="Search projects" onChange={() => {}} onClear={onClear} value="" />,
    );
    expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();

    rerender(
      <SearchField
        aria-label="Search projects"
        onChange={() => {}}
        onClear={onClear}
        value="Design system"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("searchbox", { name: "Search projects" })).toBeTruthy();
  });
});
