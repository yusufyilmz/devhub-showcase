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

  it("isolates a preview and its portals from host branding while respecting reduced motion", () => {
    root.dataset.brand = "blue";
    root.dataset.theme = "studio";
    root.dataset.animation = "none";
    render(
      <ThemeScope appearance={{ font: "mono" }} brand="copper" theme="winter">
        <ThemeScope isolated mode="light">
          <ThemeScope mode="dark">
            <Portal />
          </ThemeScope>
        </ThemeScope>
      </ThemeScope>,
    );
    const { dataset } = screen.getByTestId("portal");
    expect(dataset).toMatchObject({
      animation: "none",
      font: "sans",
      mode: "dark",
      theme: "platform",
    });
    expect(dataset.brand).toBeUndefined();
    expect(root.dataset.brand).toBe("blue");
  });

  it("renders two independent previews without writing the document root", () => {
    root.dataset.mode = "dark";
    root.dataset.theme = "platform";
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
    expect([editor.dataset.mode, editor.dataset.brand, editor.dataset.spacing]).toEqual([
      "light",
      "emerald",
      "compact",
    ]);
    expect([published.dataset.mode, published.dataset.brand, published.dataset.spacing]).toEqual([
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
        element.dataset.mode,
        element.dataset.brand,
        element.dataset.radius,
        element.dataset.spacing,
      ]).toEqual(["light", "emerald", "pill", "compact"]);
    }
  });

  it("inherits the named theme independently of mode in nested scopes and portals", () => {
    root.dataset.theme = "platform";
    root.dataset.mode = "dark";
    render(
      <ThemeScope data-testid="outer" theme="studio">
        <ThemeScope mode="light">
          <Portal />
        </ThemeScope>
      </ThemeScope>,
    );
    expect(screen.getByTestId("outer").dataset).toMatchObject({ mode: "dark", theme: "studio" });
    const portal = screen.getByTestId("portal");
    expect(portal.dataset).toMatchObject({ mode: "light", theme: "studio" });
    expect(portal.hasAttribute("data-brand")).toBe(false);
  });

  it("keeps explicit colors when a full appearance object is passed to the scope", () => {
    const appearance = { brand: "pink", mode: "system", spacing: "compact", theme: "platform" };
    render(
      <ThemeScope appearance={appearance} brand="blue" mode="light" theme="studio">
        <Portal />
      </ThemeScope>,
    );
    expect(screen.getByTestId("portal").dataset).toMatchObject({
      brand: "blue",
      mode: "light",
      spacing: "compact",
      theme: "studio",
    });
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
    root.dataset.mode = "dark";
    root.dataset.brand = "sand";
    render(
      <>
        <ThemeScope data-testid="mode-only" mode="light" />
        <ThemeScope brand="violet" data-testid="brand-only" />
      </>,
    );
    expect(screen.getByTestId("mode-only").dataset.brand).toBe("sand");
    expect(screen.getByTestId("brand-only").dataset.mode).toBe("dark");
    await act(async () => {
      root.dataset.mode = "light";
    });
    expect(screen.getByTestId("brand-only").dataset.mode).toBe("light");
  });

  it("leaves colors alone when only density changes", () => {
    render(<ThemeScope appearance={{ spacing: "compact" }} data-testid="density" />);
    const element = screen.getByTestId("density");
    expect(element.hasAttribute("data-mode")).toBe(false);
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
    expect(element.style.getPropertyValue("--scale-factor")).toBe("1.1");
    expect(element.hasAttribute("data-shadow")).toBe(false);
  });

  it("renders the chosen values on the server", () => {
    const html = renderToString(<ThemeScope brand="emerald" mode="dark" />);
    expect(html).toContain('data-mode="dark"');
    expect(html).toContain('data-brand="emerald"');
  });
});
