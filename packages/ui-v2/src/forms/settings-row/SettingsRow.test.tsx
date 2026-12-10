// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SettingsRow } from "./SettingsRow";

describe("SettingsRow", () => {
  afterEach(cleanup);

  it("shows the title and description without a control by default", () => {
    render(
      <SettingsRow description="Your pages and the sources you allow." title="Private mode" />,
    );
    expect(screen.getByText("Private mode")).toBeTruthy();
    expect(screen.getByText("Your pages and the sources you allow.")).toBeTruthy();
    expect(screen.queryByRole("switch")).toBeNull();
  });

  it("names the switch with the title and describes it with the description", () => {
    render(
      <SettingsRow
        description="Your pages and the sources you allow."
        title="Private mode"
        variant="switch"
      />,
    );
    const toggle = screen.getByRole("switch", { name: "Private mode" });
    expect(toggle.getAttribute("aria-describedby")).toBeTruthy();
    const describedBy = toggle.getAttribute("aria-describedby") ?? "";
    expect(document.getElementById(describedBy)?.textContent).toBe(
      "Your pages and the sources you allow.",
    );
  });

  it("reports changes from the switch", () => {
    const onCheckedChange = vi.fn();
    render(
      <SettingsRow
        defaultChecked={false}
        onCheckedChange={onCheckedChange}
        title="Private mode"
        variant="switch"
      />,
    );
    const toggle = screen.getByRole("switch", { name: "Private mode" });
    fireEvent.click(toggle);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("keeps a disabled switch from changing", () => {
    const onCheckedChange = vi.fn();
    render(
      <SettingsRow
        disabled
        onCheckedChange={onCheckedChange}
        title="Private mode"
        variant="switch"
      />,
    );
    fireEvent.click(screen.getByRole("switch", { name: "Private mode" }));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });
});
