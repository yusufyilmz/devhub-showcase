// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ChatContextBadge } from "./ChatContextBadge";

describe("ChatContextBadge", () => {
  afterEach(cleanup);

  it("shows the default Studio label with the assistant glyph", () => {
    const { container } = render(<ChatContextBadge />);
    expect(screen.getByText("Studio")).toBeTruthy();
    expect(container.querySelector("[data-slot='assistant-glyph']")).not.toBeNull();
  });

  it("uses a custom label and a custom icon", () => {
    const { container } = render(
      <ChatContextBadge icon={<span data-testid="mark" />} label="Portfolio" />,
    );
    expect(screen.getByText("Portfolio")).toBeTruthy();
    expect(screen.getByTestId("mark")).toBeTruthy();
    expect(container.querySelector("[data-slot='assistant-glyph']")).toBeNull();
  });

  it("hides the icon when null is passed", () => {
    const { container } = render(<ChatContextBadge icon={null} label="Fitness" />);
    expect(container.querySelector("svg")).toBeNull();
    expect(screen.getByText("Fitness")).toBeTruthy();
  });
});
