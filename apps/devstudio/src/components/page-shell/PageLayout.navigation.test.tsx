// @vitest-environment jsdom

import type { ReactNode } from "react";

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PageLayout } from "./PageLayout";

const pathname = vi.hoisted(() => vi.fn<() => string>());
vi.mock("next/navigation", () => ({ usePathname: pathname }));
vi.mock("@mystudio/ui/page-shell", () => ({
  PageShell: ({ bodyClassName, children }: { bodyClassName?: string; children: ReactNode }) => (
    <div className={bodyClassName} data-testid="document-shell">
      {children}
    </div>
  ),
}));
vi.mock("./PageProviders", () => ({
  PageProviders: ({
    defaultMode,
    defaultTheme,
    locale,
    navigation,
  }: {
    defaultMode: string;
    defaultTheme?: string;
    locale?: string;
    navigation?: ReactNode;
  }) => (
    <span
      data-locale={locale}
      data-navigation={Boolean(navigation)}
      data-testid="page-providers"
      data-theme={defaultTheme ?? undefined}
    >
      {defaultMode}
    </span>
  ),
}));

describe("PageLayout", () => {
  afterEach(cleanup);

  it("keeps the portfolio mode after hydration and scopes it to its original path", () => {
    const shell = () => (
      <PageLayout
        appearance={{ accent: "violet", defaultTheme: "system" }}
        customDomain={false}
        defaultMode="system"
        documentLanguage="en"
        locale="tr"
        portfolioTheme="paper"
      >
        <main />
      </PageLayout>
    );
    pathname.mockReturnValue("/ada");
    const { container, rerender } = render(shell());
    expect(container.textContent).toBe("system");
    expect(screen.getByTestId("page-providers").dataset.navigation).toBe("true");
    expect(screen.getByTestId("page-providers").dataset.locale).toBe("tr");
    for (const [path, mode] of [
      ["/studio", "dark"],
      ["/bea", "light"],
      ["/ada", "system"],
    ] as const) {
      pathname.mockReturnValue(path);
      rerender(shell());
      expect(container.textContent).toBe(mode);
      expect(screen.getByTestId("page-providers").dataset.theme).toBe(
        path === "/studio" ? "platform" : undefined,
      );
      expect(
        screen.getByTestId("document-shell").classList.contains("platform-page-background"),
      ).toBe(path === "/studio");
    }
  });

  it("keeps custom domains light regardless of the path", () => {
    const shell = () => (
      <PageLayout
        appearance={{ accent: "violet", defaultTheme: "dark" }}
        customDomain
        defaultMode="dark"
        defaultTheme="platform"
        documentLanguage="en"
      >
        <main />
      </PageLayout>
    );
    pathname.mockReturnValue("/ada");
    const { rerender } = render(shell());
    expect(screen.getByTestId("page-providers").textContent).toBe("light");
    expect(screen.getByTestId("page-providers").dataset.theme).toBeUndefined();
    pathname.mockReturnValue("/studio");
    rerender(shell());
    expect(screen.getByTestId("page-providers").textContent).toBe("light");
  });

  it("keeps embedded preview defaults and omits the site navigator", () => {
    const shell = () => (
      <PageLayout
        appearance={{ accent: "violet", defaultTheme: "dark" }}
        defaultMode="light"
        documentLanguage="en"
        embed
      >
        <main />
      </PageLayout>
    );
    pathname.mockReturnValue("/ada");
    const { rerender } = render(shell());
    pathname.mockReturnValue("/studio");
    rerender(shell());
    expect(screen.getByTestId("page-providers").textContent).toBe("light");
    expect(screen.getByTestId("page-providers").dataset.navigation).toBe("false");
  });
});
