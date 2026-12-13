// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LanguageSelector } from "./LanguageSelector";

const options = [
  { code: "EN", label: "English", value: "en" },
  { code: "TR", label: "Türkçe", value: "tr" },
];

describe("LanguageSelector", () => {
  afterEach(cleanup);

  it("opens the field as a menu and reports a selected option", () => {
    const onValueChange = vi.fn();
    render(<LanguageSelector onValueChange={onValueChange} options={options} value="en" />);
    const trigger = screen.getByRole("button", { name: /English/ });

    fireEvent.keyDown(trigger, { key: "Enter" });
    fireEvent.click(screen.getByRole("menuitem", { name: "Türkçe" }));

    expect(onValueChange).toHaveBeenCalledWith("tr");
  });

  it("shows the current language and is disabled when asked", () => {
    render(<LanguageSelector disabled options={options} value="tr" />);
    const trigger = screen.getByRole("button", { name: /Türkçe/ });
    expect(trigger.hasAttribute("disabled")).toBe(true);
    expect(screen.getByText("Language")).toBeTruthy();
  });

  it("reports a compact selection while keeping the controlled value", () => {
    const onValueChange = vi.fn();
    render(
      <LanguageSelector
        onValueChange={onValueChange}
        options={options}
        presentation="compact"
        value="en"
      />,
    );

    fireEvent.keyDown(screen.getByRole("button", { name: "Language: EN · English" }), {
      key: "Enter",
    });
    expect(
      screen.getByRole("menuitemradio", { name: "English" }).getAttribute("aria-checked"),
    ).toBe("true");
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Türkçe" }));
    expect(onValueChange).toHaveBeenCalledWith("tr");
    expect(screen.getByRole("button", { name: "Language: EN · English" })).toBeTruthy();
  });

  it("updates the visible locale code when compact selection is uncontrolled", () => {
    render(<LanguageSelector defaultValue="en" options={options} presentation="compact" />);

    fireEvent.keyDown(screen.getByRole("button", { name: "Language: EN · English" }), {
      key: "Enter",
    });
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Türkçe" }));

    expect(screen.getByRole("button", { name: "Language: TR · Türkçe" }).textContent).toBe("TR");
  });
});
