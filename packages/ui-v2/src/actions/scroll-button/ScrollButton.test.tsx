// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ScrollButton } from "./ScrollButton";

describe("ScrollButton", () => {
  afterEach(cleanup);

  it("defaults the accessible name from its direction and calls onClick", () => {
    const onClick = vi.fn();
    render(<ScrollButton direction="up" onClick={onClick} />);
    fireEvent.click(screen.getByRole("button", { name: "Scroll to top" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
