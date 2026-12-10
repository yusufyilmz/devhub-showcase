// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LanguageSwitch } from "./LanguageSwitch";

describe("LanguageSwitch", () => {
  afterEach(cleanup);

  it("marks the selected language and reports a different one", () => {
    const onValueChange = vi.fn();
    render(<LanguageSwitch onValueChange={onValueChange} value="en" />);

    expect(screen.getByRole("button", { name: "English" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Türkçe" }));
    expect(onValueChange).toHaveBeenCalledWith("tr");
  });
});
