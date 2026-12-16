// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SitePageShell } from "./SitePageShell";

const pathname = vi.hoisted(() => vi.fn<() => string>());
vi.mock("next/navigation", () => ({ usePathname: pathname }));
vi.mock("@shared/ui/page-shell", () => ({
  PageShell: ({ defaultMode }: { defaultMode: string }) => <span>{defaultMode}</span>,
}));

describe("SitePageShell", () => {
  afterEach(cleanup);

  it("keeps the portfolio mode after hydration and scopes it to its original path", () => {
    const shell = () => (
      <SitePageShell
        appearance={{ accent: "violet", defaultTheme: "system" }}
        customDomain={false}
        defaultMode="system"
        documentLanguage="en"
        portfolioTheme="paper"
      >
        <main />
      </SitePageShell>
    );
    pathname.mockReturnValue("/ada");
    const { container, rerender } = render(shell());
    expect(container.textContent).toBe("system");
    for (const [path, mode] of [
      ["/studio", "dark"],
      ["/bea", "light"],
      ["/ada", "system"],
    ] as const) {
      pathname.mockReturnValue(path);
      rerender(shell());
      expect(container.textContent).toBe(mode);
    }
  });
});
