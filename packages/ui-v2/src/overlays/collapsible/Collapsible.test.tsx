// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./Collapsible";

afterEach(cleanup);

function Example({ defaultOpen = false }: { defaultOpen?: boolean }) {
  return (
    <Collapsible defaultOpen={defaultOpen}>
      <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
      <CollapsibleContent>Manage additional page settings.</CollapsibleContent>
    </Collapsible>
  );
}

describe("Collapsible", () => {
  it("hides its content until the trigger is pressed", () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Advanced settings" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Manage additional page settings.")).toBeNull();
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Manage additional page settings.")).toBeTruthy();
  });

  it("starts open when defaultOpen is set", () => {
    render(<Example defaultOpen />);
    expect(
      screen.getByRole("button", { name: "Advanced settings" }).getAttribute("data-state"),
    ).toBe("open");
    expect(screen.getByText("Manage additional page settings.")).toBeTruthy();
  });

  it("toggles back closed on a second press", () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Advanced settings" });
    fireEvent.click(trigger);
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Manage additional page settings.")).toBeNull();
  });
});
