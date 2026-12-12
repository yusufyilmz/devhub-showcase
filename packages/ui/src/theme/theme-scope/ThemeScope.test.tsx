// @vitest-environment jsdom

import { renderToString } from "react-dom/server";

import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ThemeScope, useThemeScope } from "./index";

const root = document.documentElement;

function Portal() {
  return <div data-testid="portal" {...useThemeScope()} />;
}

function PortalWithClasses() {
  return <div className="rounded-md" data-testid="styled-portal" {...useThemeScope()} />;
}

function EffectPreview({ blur }: { blur?: string }) {
  return (
    <ThemeScope appearance={{ "effect-glow-blur": "20px" }}>
      <ThemeScope appearance={{ "effect-glow-blur": blur, "effect-intensity": "subtle" }}>
        <Portal />
      </ThemeScope>
    </ThemeScope>
  );
}

describe("ThemeScope", () => {
  afterEach(() => {
    cleanup();
    for (const { name } of Array.from(root.attributes)) root.removeAttribute(name);
  });

  it("carries allowed effect overrides into portals and restores inherited values", () => {
    const { rerender } = render(<EffectPreview blur="8px" />);
    const { dataset } = screen.getByTestId("portal");
    expect(dataset.effectGlowBlur).toBe("8px");
    expect(dataset.effectIntensity).toBe("subtle");
    rerender(<EffectPreview />);
    expect(dataset.effectGlowBlur).toBe("20px");
    expect(root.dataset.effectGlowBlur).toBeUndefined();
  });

  it("renders two independent previews without writing the document root", () => {
    root.dataset.theme = "dark";
    root.dataset.brand = "platform";
    const before = root.outerHTML.split(">")[0];
    render(
      <>
        <ThemeScope
          appearance={{ spacing: "compact" }}
          brand="emerald"
          data-testid="editor"
          mode="light"
        />
        <ThemeScope
          appearance={{ spacing: "spacious" }}
          brand="violet"
          data-testid="published"
          mode="dark"
        />
      </>,
    );
    const editor = screen.getByTestId("editor");
    const published = screen.getByTestId("published");
    expect([editor.dataset.theme, editor.dataset.brand, editor.dataset.spacing]).toEqual([
      "light",
      "emerald",
      "compact",
    ]);
    expect([published.dataset.theme, published.dataset.brand, published.dataset.spacing]).toEqual([
      "dark",
      "violet",
      "spacious",
    ]);
    expect(editor.classList.contains("dark")).toBe(false);
    expect(published.classList.contains("dark")).toBe(true);
    expect(root.outerHTML.split(">")[0]).toBe(before);
  });

  it("inherits what a nested scope leaves out and keeps color pairs together", () => {
    render(
      <ThemeScope appearance={{ radius: "pill" }} brand="emerald" mode="dark">
        <ThemeScope appearance={{ spacing: "compact" }} data-testid="inner" mode="light">
          <Portal />
        </ThemeScope>
      </ThemeScope>,
    );
    for (const element of [screen.getByTestId("inner"), screen.getByTestId("portal")]) {
      expect([
        element.dataset.theme,
        element.dataset.brand,
        element.dataset.radius,
        element.dataset.spacing,
      ]).toEqual(["light", "emerald", "pill", "compact"]);
    }
  });

  it("does not replace a portal element's own classes", () => {
    render(
      <ThemeScope brand="blue" mode="dark">
        <PortalWithClasses />
      </ThemeScope>,
    );
    expect(screen.getByTestId("styled-portal").className).toBe("rounded-md");
  });

  it("takes the missing half of a color pair from the document root and follows it", async () => {
    root.dataset.theme = "dark";
    root.dataset.brand = "sand";
    render(
      <>
        <ThemeScope data-testid="mode-only" mode="light" />
        <ThemeScope brand="violet" data-testid="brand-only" />
      </>,
    );
    expect(screen.getByTestId("mode-only").dataset.brand).toBe("sand");
    expect(screen.getByTestId("brand-only").dataset.theme).toBe("dark");
    await act(async () => {
      root.dataset.theme = "light";
    });
    expect(screen.getByTestId("brand-only").dataset.theme).toBe("light");
  });

  it("leaves colors alone when only density changes", () => {
    render(<ThemeScope appearance={{ spacing: "compact" }} data-testid="density" />);
    const element = screen.getByTestId("density");
    expect(element.hasAttribute("data-theme")).toBe(false);
    expect(element.hasAttribute("data-brand")).toBe(false);
    expect(element.className).not.toContain("bg-background");
  });

  it("reads saved legacy aliases and drops unsupported values", () => {
    render(
      <ThemeScope
        appearance={{
          container: "large",
          radius: "circle",
          scale: "110",
          shadow: "nope",
          spacing: "cozy",
          transition: "elastic",
        }}
        data-testid="saved"
      />,
    );
    const element = screen.getByTestId("saved");
    expect(element.dataset.radius).toBe("pill");
    expect(element.dataset.spacing).toBe("spacious");
    expect(element.dataset.transition).toBe("bouncy");
    expect(element.dataset.containerSize).toBe("large");
    expect(element.style.getPropertyValue("--text-scale")).toBe("1.1");
    expect(element.hasAttribute("data-shadow")).toBe(false);
  });

  it("renders the chosen values on the server", () => {
    const html = renderToString(<ThemeScope brand="emerald" mode="dark" />);
    expect(html).toContain('data-theme="dark"');
    expect(html).toContain('data-brand="emerald"');
  });
});
