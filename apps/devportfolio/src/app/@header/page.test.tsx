import { describe, expect, it, vi } from "vitest";

import { Navigation } from "../../features/navigation/components/Navigation";
import RestHeader from "./[...rest]/page";
import DefaultHeader from "./default";
import HomeHeader from "./page";
import TurkishHeader from "./tr/page";

vi.mock("../../utils/locale", () => ({ getLocale: async () => "en" }));

describe("MyDevPortfolio header slot", () => {
  it("draws the navigation on the home pages only", async () => {
    expect(await HomeHeader()).toMatchObject({ props: { locale: "en" }, type: Navigation });
    expect(TurkishHeader()).toMatchObject({ props: { locale: "tr" }, type: Navigation });
    expect(RestHeader()).toBeNull();
    expect(DefaultHeader()).toBeNull();
  });
});
