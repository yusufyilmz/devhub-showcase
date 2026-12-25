import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { SiteHeader } from "./SiteHeader";

const site = "3f8b1a52-6a0e-4a53-9a3a-0c6d8b1a2f10";
const mocks = vi.hoisted(() => ({ readSite: vi.fn(), signedIn: true }));

vi.mock("@internal/lib/services/pageforge-drafts", () => ({
  getPageForgeDrafts: async () => ({ readSite: mocks.readSite }),
}));
vi.mock("@/features/platform/home/get-home-links", () => ({
  getHomeAction: async () => ({ href: "/studio", label: "Open", signedIn: mocks.signedIn }),
}));
vi.mock("@/features/pageforge/access/builder-access", () => ({ isPageForgeEnabled: () => true }));
vi.mock("@/i18n/get-interface-locale", () => ({ getInterfaceLocale: async () => "en" }));
vi.mock("@/features/account/services/save-account-locale", () => ({
  saveAccountLocaleAction: vi.fn(),
  saveStudioLocaleAction: vi.fn(),
}));
vi.mock("@/features/account/components/InterfaceLanguageForm", () => ({
  InterfaceLanguageForm: () => null,
}));
vi.mock("@/components/account-menu", () => ({
  ProfileMenu: () => <button type="button">Profile menu</button>,
}));
vi.mock("./PlatformHeader", () => ({
  PlatformHeader: ({
    accountMenu,
    hideAction,
    locale,
  }: {
    accountMenu?: ReactNode;
    hideAction?: boolean;
    locale: string;
  }) => (
    <div>
      {hideAction && "no-action "}
      {locale}
      {accountMenu}
    </div>
  ),
}));
vi.mock("./StudioHeader", () => ({
  StudioHeader: ({ links }: { links: { label: string }[] }) => (
    <nav>{links.map(({ label }) => label).join("|")}</nav>
  ),
}));

const chrome = { kind: "studio", path: `/studio/sites/${site}` } as const;
const render = async () => renderToStaticMarkup(await SiteHeader({ chrome }));

describe("SiteHeader", () => {
  beforeEach(() => {
    mocks.signedIn = true;
    mocks.readSite.mockReset().mockResolvedValue({ id: site, settings: { title: "My site" } });
  });

  it("links the member's open site beside the site list", async () => {
    expect(await render()).toBe("<nav>Sites|My site</nav>");
  });

  it("reads no drafts and links no sites for a signed-out visitor", async () => {
    mocks.signedIn = false;

    expect(await render()).toBe("<nav></nav>");
    expect(mocks.readSite).not.toHaveBeenCalled();
  });

  it("gives the home page its language and a profile menu only when signed in", async () => {
    const home = async () =>
      renderToStaticMarkup(await SiteHeader({ chrome: { kind: "home", locale: "tr" } }));

    expect(await home()).toContain("Profile menu");
    mocks.signedIn = false;
    expect(await home()).toBe("<div>tr</div>");
  });

  it("offers no sign-in link on the sign-in screen itself", async () => {
    const legal = async (path: string) =>
      renderToStaticMarkup(await SiteHeader({ chrome: { kind: "legal", path } }));

    expect(await legal("/login")).toContain("no-action");
    expect(await legal("/auth/privacy")).not.toContain("no-action");
  });

  it("draws nothing for a URL without a header", async () => {
    expect(await SiteHeader({ chrome: null })).toBeNull();
  });
});
