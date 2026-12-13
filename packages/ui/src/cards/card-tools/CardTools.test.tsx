// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CardTools } from "./CardTools";

afterEach(cleanup);

const tools = [
  { icon: <svg />, label: "Editor" },
  { href: "/docs", icon: <svg />, label: "Docs" },
];

describe("CardTools", () => {
  it("renders the title, description and one named item per tool", () => {
    render(<CardTools description="Icons lift on hover." title="Toolkit" tools={tools} />);
    expect(screen.getByRole("heading", { name: "Toolkit" })).toBeTruthy();
    expect(screen.getByText("Icons lift on hover.")).toBeTruthy();
    expect(screen.getByRole("img", { name: "Editor" })).toBeTruthy();
  });

  it("makes a linked tool keyboard reachable", () => {
    render(<CardTools title="Toolkit" tools={tools} />);
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link.getAttribute("href")).toBe("/docs");
  });

  it("reports its state as a data attribute", () => {
    const { container } = render(<CardTools state="hover" title="Lifted" tools={tools} />);
    expect(container.querySelector("[data-slot='card-tools']")?.getAttribute("data-state")).toBe(
      "hover",
    );
  });
});
