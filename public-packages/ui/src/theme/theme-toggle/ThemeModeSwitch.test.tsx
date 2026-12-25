// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ThemeModeSwitch } from "./ThemeModeSwitch";

describe("ThemeModeSwitch", () => {
  afterEach(cleanup);

  it("reports the chosen theme mode and keeps the current one pressed", () => {
    const onValueChange = vi.fn();
    render(<ThemeModeSwitch onValueChange={onValueChange} value="system" />);

    expect(screen.getByRole("button", { name: "System" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Dark" }));
    expect(onValueChange).toHaveBeenCalledWith("dark");
  });

  it("names the group and each mode with the host's labels", () => {
    render(
      <ThemeModeSwitch labels={{ dark: "Koyu", group: "Tema", light: "Açık", system: "Sistem" }} />,
    );

    expect(screen.getByRole("group", { name: "Tema" })).toBeTruthy();
    for (const name of ["Sistem", "Koyu", "Açık"])
      expect(screen.getByRole("button", { name })).toBeTruthy();
  });
});
