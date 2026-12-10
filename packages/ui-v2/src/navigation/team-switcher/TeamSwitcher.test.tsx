// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TeamSwitcher } from "./TeamSwitcher";

describe("TeamSwitcher", () => {
  afterEach(cleanup);

  it("opens the team list and reports the chosen team", () => {
    const onSelect = vi.fn();
    render(
      <TeamSwitcher
        logo="S"
        name="Sathittham.com"
        plan="Enterprise"
        teams={[{ logo: "A", name: "Acme", onSelect, plan: "Team" }]}
      />,
    );

    const trigger = screen.getByRole("button", { name: /Sathittham\.com/ });
    fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false, pointerType: "mouse" });

    fireEvent.click(screen.getByRole("menuitem", { name: /Acme/ }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
