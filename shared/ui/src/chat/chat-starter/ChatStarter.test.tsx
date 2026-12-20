// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ChatStarter } from "./ChatStarter";

describe("ChatStarter", () => {
  afterEach(cleanup);

  it("renders a button with its title and detail", () => {
    render(<ChatStarter detail="Find the right words." title="Refine my summary" />);
    const button = screen.getByRole("button", { name: /Refine my summary/ });
    expect(button.getAttribute("type")).toBe("button");
    expect(button.textContent).toContain("Find the right words.");
  });

  it("reports the selected state through aria-pressed", () => {
    const { rerender } = render(
      <ChatStarter detail="Make the work shine." selected={false} title="Polish project copy" />,
    );
    expect(screen.getByRole("button").getAttribute("aria-pressed")).toBe("false");
    rerender(<ChatStarter detail="Make the work shine." selected title="Polish project copy" />);
    expect(screen.getByRole("button").getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button").getAttribute("data-selected")).toBe("true");
  });

  it("calls onClick when pressed", () => {
    const onClick = vi.fn();
    render(
      <ChatStarter
        detail="Bring it all together."
        onClick={onClick}
        title="Organize my portfolio"
      />,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("switches to a horizontal row for list layouts", () => {
    render(<ChatStarter detail="Roles and highlights." layout="row" title="Experience" />);
    expect(screen.getByRole("button").getAttribute("data-layout")).toBe("row");
  });
});
