// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { LanguageSelector } from "./LanguageSelector";

const options = [
  { label: "English", value: "en" },
  { label: "Türkçe", value: "tr" },
];

describe("LanguageSelector", () => {
  afterEach(cleanup);

  it("shows the current language and is disabled when asked", () => {
    render(<LanguageSelector disabled options={options} value="tr" />);
    const trigger = screen.getByRole("button", { name: /Türkçe/ });
    expect(trigger.hasAttribute("disabled")).toBe(true);
    expect(screen.getByText("Language")).toBeTruthy();
  });
});
