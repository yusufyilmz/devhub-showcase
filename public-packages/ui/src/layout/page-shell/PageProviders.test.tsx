// @vitest-environment jsdom
import { type ReactNode, useContext } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useCompanionLayout } from "../../chat/agent-companion/layout-storage";
import { useNotification } from "../../feedback/toast/toast-context";
import { AppearanceConfigContext } from "../../theme/appearance/appearance-config-context";
import { createThemeStore } from "../../theme/provider/theme-store";
import { PageProviders, type PageProvidersProps } from "./PageProviders";

const store = createThemeStore({ storageKey: "page-providers:test", version: 1 });

function SaveButton() {
  const { showSuccess } = useNotification();
  return (
    <button onClick={() => showSuccess("Changes saved")} type="button">
      Save
    </button>
  );
}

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

  it("shows a notification raised on the page until the visitor dismisses it", () => {
    mount(<SaveButton />);

    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByText("Changes saved")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByText("Changes saved")).toBeNull();
  });

  it("applies the page's theme to the document", () => {
    mount(<SaveButton />, { accent: "violet", defaultTheme: "paper" });

    expect(document.documentElement.dataset.theme).toBe("paper");
    expect(document.documentElement.dataset.accent).toBe("violet");
  });

  it("hands the host's words to the appearance controls", () => {
    mount(<SearchLabel />, { appearanceLabels: { search: "Görünümde ara" } });

    expect(screen.getByText("Görünümde ara")).toBeTruthy();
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
