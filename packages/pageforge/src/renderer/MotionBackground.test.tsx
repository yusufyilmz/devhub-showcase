// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";

import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { id } from "../__mocks__/fixtures";
import { motionLayouts } from "../catalog/sections/motion-layouts";
import { ComposedSection } from "./ComposedSection";

describe("Motion backgrounds in the saved section renderer", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it.each(["Video hero", "GIF hero"])(
    "stops %s when the section's motion setting changes",
    (name) => {
      const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
      const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
      const draft = motionLayouts([]).find((entry) => entry.kind === name)?.draft;
      if (!draft) throw new Error("Missing hero");
      const changed = (animation: "none" | "smooth") => (
        <ComposedSection
          assetUrl={() => ""}
          hrefForPage={() => undefined}
          section={{ ...draft, document: { ...draft.document, theme: { animation } } }}
          width="contained"
        />
      );
      const { container, getByRole, queryByRole, rerender } = render(changed("smooth"));
      fireEvent.click(getByRole("button", { name: "Play background" }));
      const selector = 'video, img[src$=".gif"]';
      const active = container.querySelector(selector);
      if (!active) throw new Error("No running background");
      if (name === "Video hero") {
        expect(play).toHaveBeenCalledOnce();
        fireEvent.playing(active);
      } else fireEvent.load(active);
      expect(getByRole("button", { name: "Pause background" })).toBeDefined();
      rerender(changed("none"));
      expect(queryByRole("button")).toBeNull();
      expect(container.querySelector(selector)).toBeNull();
      if (name === "Video hero") expect(pause).toHaveBeenCalled();
      expect(container.querySelector('[data-slot="motion-poster"]')).toBeTruthy();
      rerender(changed("smooth"));
      expect(container.querySelector(selector)).toBeNull();
      expect(getByRole("button", { name: "Play background" })).toBeDefined();
    },
  );

  it("keeps stills visible and loads no playback resources before activation", () => {
    for (const { draft } of motionLayouts([])) {
      const html = renderToStaticMarkup(
        <ComposedSection
          assetUrl={() => ""}
          hrefForPage={() => undefined}
          section={draft}
          width="contained"
        />,
      );
      expect(html).toContain("/artwork/motion/tides.png");
      expect(html).toContain("Play background");
      expect(html).not.toMatch(/<video|<iframe|tides\.(gif|webm)/);
    }
  });

  it("resolves approved posters through the host and never resolves disabled decoration", () => {
    const assetUrl = vi.fn((assetId: string) => `/site/image/${assetId}`);
    const { draft } = motionLayouts([
      { bytes: 42, id: id(1), label: "Dawn", status: "approved" },
    ])[0]!;
    function render() {
      return renderToStaticMarkup(
        <ComposedSection
          assetUrl={assetUrl}
          hrefForPage={() => undefined}
          language="tr-TR"
          section={draft}
          width="contained"
        />,
      );
    }
    const html = render();
    expect(html).toContain(`/site/image/${id(1)}`);
    expect(html).toContain("Arka planı oynat");
    assetUrl.mockClear();
    draft.document.background = { ...draft.document.background, enabled: false };
    expect(render()).not.toContain("Arka planı oynat");
    expect(assetUrl).not.toHaveBeenCalled();
  });
});
