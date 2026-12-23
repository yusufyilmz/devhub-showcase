// @vitest-environment jsdom
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { useEmbeddedDocumentTheme } from "./use-embedded-document-theme";

const appearance = { accent: "violet", defaultTheme: "light" } as const;

describe("useEmbeddedDocumentTheme", () => {
  afterEach(cleanup);

  it("selects the portfolio theme and accent by attribute, and restores the host's", () => {
    const root = document.documentElement;
    root.dataset.previewAccent = "aqua";
    const { unmount } = renderHook(() =>
      useEmbeddedDocumentTheme({ appearance, documentLanguage: "en", portfolioTheme: "paper" }),
    );
    expect(root.dataset.portfolioTheme).toBe("paper");
    expect(root.dataset.previewAccent).toBe("violet");
    expect(root.style.cssText).toBe("");
    unmount();
    expect(root.dataset.portfolioTheme).toBeUndefined();
    expect(root.dataset.previewAccent).toBe("aqua");
  });
});
