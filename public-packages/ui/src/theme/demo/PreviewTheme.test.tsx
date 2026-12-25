// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PreviewThemeProvider, SharedPreviewThemeFrame, usePreviewTheme } from "./PreviewTheme";

function Picker() {
  const { setTheme } = usePreviewTheme();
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
      <PreviewThemeProvider>
        <Picker />
        <SharedPreviewThemeFrame>First</SharedPreviewThemeFrame>
        <SharedPreviewThemeFrame flat>Second</SharedPreviewThemeFrame>
      </PreviewThemeProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Paper" }));
    for (const text of ["First", "Second"]) {
      expect(screen.getByText(text).dataset.portfolioTheme).toBe("paper");
    }
    expect(screen.getByText("Second").className).toContain("themed-frame-flat");
  });
});
