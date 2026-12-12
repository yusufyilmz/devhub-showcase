// @vitest-environment jsdom

import { renderToString } from "react-dom/server";

import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeScope } from "../theme/theme-scope";
import { MotionPresence } from "./MotionPresence";
import { useMotionPreference } from "./useMotionPreference";

let reducedMotion = false;

function Preference() {
  return <output>{JSON.stringify(useMotionPreference())}</output>;
}

describe("MotionPresence", () => {
  beforeEach(() => {
    reducedMotion = false;
    vi.stubGlobal("matchMedia", () => ({
      addEventListener() {},
      get matches() {
        return reducedMotion;
      },
      removeEventListener() {},
    }));
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute("data-transition");
  });

  it("server renders visible content with no hidden entrance state", () => {
    const html = renderToString(<MotionPresence show>Saved</MotionPresence>);
    expect(html).toContain("Saved");
    expect(html).not.toContain("opacity:0");
  });

  it("makes leaving content inert, then removes it", async () => {
    const view = render(
      <MotionPresence show>
        <button type="button">Close</button>
      </MotionPresence>,
    );
    const item = screen.getByRole("button").parentElement as HTMLElement;
    expect(item.hasAttribute("inert")).toBe(false);
    view.rerender(
      <MotionPresence show={false}>
        <button type="button">Close</button>
      </MotionPresence>,
    );
    expect(item.hasAttribute("inert")).toBe(true);
    await waitFor(() => expect(item.isConnected).toBe(false));
  });

  it("follows the device, the root preference and the nearest scope", () => {
    const read = () => JSON.parse(screen.getByRole("status").textContent ?? "{}");
    document.documentElement.dataset.transition = "none";
    const view = render(<Preference />);
    expect(read()).toEqual({ decorative: true, transitions: false });
    view.unmount();

    const scoped = render(
      <ThemeScope appearance={{ animation: "none", transition: "smooth" }}>
        <Preference />
      </ThemeScope>,
    );
    expect(read()).toEqual({ decorative: false, transitions: true });
    scoped.unmount();

    reducedMotion = true;
    render(<Preference />);
    expect(read()).toEqual({ decorative: false, transitions: false });
  });
});
