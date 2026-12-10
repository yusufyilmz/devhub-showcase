// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LanguageSwitch } from "./LanguageSwitch";

describe("LanguageSwitch", () => {
  afterEach(cleanup);

  it("marks the selected language and reports a different one", () => {
    const onValueChange = vi.fn();
    render(<LanguageSwitch onValueChange={onValueChange} value="en" />);

    fireEvent.keyDown(screen.getByRole("button", { name: "Language: English" }), { key: "Enter" });
    expect(
      screen.getByRole("menuitemradio", { name: "English" }).getAttribute("aria-checked"),
    ).toBe("true");
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Türkçe" }));
    expect(onValueChange).toHaveBeenCalledWith("tr");
    expect(screen.getByRole("button", { name: "Language: English" })).toBeTruthy();
  });

  it("updates the visible locale when selection is uncontrolled", () => {
    render(<LanguageSwitch defaultValue="en" />);
    fireEvent.keyDown(screen.getByRole("button", { name: "Language: English" }), { key: "Enter" });
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Türkçe" }));
    expect(screen.getByRole("button", { name: "Language: Türkçe" }).textContent).toBe("TR");
  });
});
