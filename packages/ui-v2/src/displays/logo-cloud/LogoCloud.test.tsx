// @vitest-environment jsdom

import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { LogoCloud } from "./LogoCloud";

describe("LogoCloud", () => {
  afterEach(cleanup);

  it("renders one tile per logo with its text name", () => {
    render(<LogoCloud logos={[{ name: "Atlas" }, { name: "Orbit" }]} />);

    const list = screen.getByRole("list", { name: "Logos" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Atlas")).toBeTruthy();
  });

  it("uses the alt text for image logos", () => {
    render(<LogoCloud logos={[{ alt: "Fictional studio", src: "/logo.svg" }]} />);

    expect(screen.getByRole("img", { name: "Fictional studio" }).getAttribute("src")).toBe(
      "/logo.svg",
    );
  });

  it("links a tile when it has an href", () => {
    render(<LogoCloud logos={[{ href: "https://example.com", name: "Atlas" }]} />);

    expect(screen.getByRole("link", { name: "Atlas" }).getAttribute("href")).toBe(
      "https://example.com",
    );
  });

  it("renders nothing without logos", () => {
    const { container } = render(<LogoCloud logos={[]} />);

    expect(container.firstChild).toBeNull();
  });
});
