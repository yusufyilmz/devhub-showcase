// @vitest-environment jsdom
import { type ReactNode, useContext } from "react";

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useCompanionLayout } from "../../chat/agent-companion/layout-storage";
import { Mail } from "../../icons";
import { AppearanceConfigContext } from "../../theme/providers/labels/appearance-config-context";
import { createThemeStore } from "../../theme/providers/theme-provider/theme-store";
import { PageProviders, type PageProvidersProps } from "./PageProviders";

const store = createThemeStore({ storageKey: "page-providers:test", version: 1 });

function SearchLabel() {
  return <p>{useContext(AppearanceConfigContext).labels?.search}</p>;
}

function CompanionPosition() {
  const { layout } = useCompanionLayout("studio");
  return <p>{layout ? `${layout.x},${layout.y}` : "Default position"}</p>;
}

const mount = (children: ReactNode, options: Partial<PageProvidersProps> = {}) =>
  render(
    <PageProviders defaultMode="light" store={store} {...options}>
      {children}
    </PageProviders>,
  );

describe("PageProviders", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: () => {},
      matches: false,
      removeEventListener: () => {},
    }));
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    for (const { name } of [...document.documentElement.attributes])
      document.documentElement.removeAttribute(name);
    vi.unstubAllGlobals();
  });

  it("applies the page's theme to the document", () => {
    mount("Page", { accent: "violet", defaultTheme: "paper" });

    expect(document.documentElement.dataset.theme).toBe("paper");
    expect(document.documentElement.dataset.accent).toBe("violet");
  });

  it("hands the host's words to the appearance controls", () => {
    mount(<SearchLabel />, { appearanceLabels: { search: "Görünümde ara" } });

    expect(screen.getByText("Görünümde ara")).toBeTruthy();
  });

  it("draws icons with the host's defaults, which an icon can still override", () => {
    const { container } = mount(
      <>
        <Mail />
        <Mail size={16} />
      </>,
      { icons: { nonScalingStroke: true, size: 32, strokeWidth: 1.5 } },
    );

    const [normal, sized] = container.querySelectorAll("svg");
    expect(normal?.getAttribute("width")).toBe("32");
    expect(normal?.getAttribute("stroke-width")).toBe("1.5");
    expect(normal?.firstElementChild?.getAttribute("vector-effect")).toBe("non-scaling-stroke");
    expect(sized?.getAttribute("width")).toBe("16");
  });

  it("places the companion where the host's storage remembers it", () => {
    mount(<CompanionPosition />, {
      companionLayout: {
        readLayout: () => ({ x: 4, y: 8 }),
        subscribe: () => () => {},
        writeLayout: () => {},
      },
    });

    expect(screen.getByText("4,8")).toBeTruthy();
  });
});
