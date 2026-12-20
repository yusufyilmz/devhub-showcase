// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Brand } from "./Brand";

describe("Brand", () => {
  afterEach(cleanup);

  it("links the wordmark and names an icon-only mark", () => {
    const { unmount } = render(<Brand href="/" />);
    expect(screen.getByRole("link", { name: "mydevstudio." }).getAttribute("href")).toBe("/");
    unmount();

    render(<Brand href="/" kind="mark" label="Home" />);
    expect(screen.getByRole("link", { name: "Home" })).toBeTruthy();
  });
});
