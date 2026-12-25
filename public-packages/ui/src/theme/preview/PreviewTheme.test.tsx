// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SharedThemePreviewFrame, ThemePreviewProvider, useThemePreview } from "./PreviewTheme";

function Picker() {
  const { setTheme } = useThemePreview();
  return (
    <button onClick={() => setTheme("paper")} type="button">
      Paper
    </button>
  );
}

describe("PreviewTheme", () => {
  afterEach(cleanup);

  it("shares one demo theme between the picker and every frame", () => {
    render(
      <ThemePreviewProvider>
        <Picker />
        <SharedThemePreviewFrame>First</SharedThemePreviewFrame>
        <SharedThemePreviewFrame flat>Second</SharedThemePreviewFrame>
      </ThemePreviewProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Paper" }));
    for (const text of ["First", "Second"]) {
      expect(screen.getByText(text).dataset.portfolioTheme).toBe("paper");
    }
    expect(screen.getByText("Second").className).toContain("themed-frame-flat");
  });
});
