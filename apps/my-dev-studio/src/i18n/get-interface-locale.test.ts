import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  confirmed: vi.fn(),
  cookie: vi.fn(),
  header: vi.fn(),
  preference: vi.fn(),
}));
vi.mock("@mydevstudio/services/auth", () => ({ requireConfirmedUser: mocks.confirmed }));
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: mocks.cookie }),
  headers: async () => ({ get: mocks.header }),
}));
vi.mock("@mydevstudio/services/auth/server", () => ({
  createClient: async () => ({
    from: () => ({
      select: () => ({ eq: () => ({ eq: () => ({ maybeSingle: mocks.preference }) }) }),
    }),
  }),
}));

import { getInterfaceLocale, routeLocale } from "./get-interface-locale";

describe("interface locale resolution", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.confirmed.mockResolvedValue({ id: "confirmed-owner" });
    mocks.preference.mockResolvedValue({ data: { value: "tr" } });
    mocks.cookie.mockReturnValue({ value: "en" });
    mocks.header.mockReturnValue("en-US");
  });

  it("keeps explicit homepage routes authoritative without reading account storage", async () => {
    expect(await getInterfaceLocale("/")).toBe("en");
    expect(await getInterfaceLocale("/tr")).toBe("tr");
    expect(mocks.preference).not.toHaveBeenCalled();
  });

  it("uses the account locale on a direct Studio editor link", async () => {
    expect(await getInterfaceLocale("/studio/sites/site-id/pages/page-id?panel=sections")).toBe(
      "tr",
    );
    expect(routeLocale("/studio/sites/site-id/pages/page-id")).toBeUndefined();
    expect(routeLocale("/olive/tr/about")).toBeUndefined();
  });

  it("falls back to the cookie on unavailable or invalid account data", async () => {
    mocks.preference.mockRejectedValueOnce(new Error("unavailable"));
    expect(await getInterfaceLocale("/studio/account")).toBe("en");
    mocks.preference.mockResolvedValueOnce({ data: { value: "unsupported" } });
    expect(await getInterfaceLocale("/studio/billing")).toBe("en");
  });

  it("uses the signed-out preference after sign-out and the account choice after sign-in", async () => {
    mocks.cookie.mockReturnValue({ value: "tr" });
    mocks.confirmed.mockRejectedValueOnce(new Error("signed out"));
    expect(await getInterfaceLocale("/login")).toBe("tr");
    mocks.preference.mockResolvedValueOnce({ data: { value: "en" } });
    expect(await getInterfaceLocale("/studio")).toBe("en");
  });

  it("falls through invalid stored values to the browser and then English", async () => {
    mocks.preference.mockResolvedValue({ data: { value: "unsupported" } });
    mocks.cookie.mockReturnValue({ value: "unsupported" });
    mocks.header.mockReturnValue("tr-TR,en;q=0.8");
    expect(await getInterfaceLocale("/studio")).toBe("tr");
    mocks.header.mockReturnValue("es-ES");
    expect(await getInterfaceLocale("/login")).toBe("en");
  });
});
