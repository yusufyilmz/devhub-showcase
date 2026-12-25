import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import { getLocale } from "@/utils/locale";

import LoginPage from "./page";

vi.mock(import("@/utils/locale"), () => ({ getLocale: vi.fn() }));
vi.mock(
  import("@/env"),
  () =>
    ({
      env: {
        MYDEVSTUDIO_ORIGIN: "https://studio.example.test",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "fixture",
        NEXT_PUBLIC_SUPABASE_URL: "https://identity.example.test",
      },
    }) as any,
);

describe("portfolio login", () => {
  it.each([
    ["en", "Open my portfolio"],
    ["tr", "Portfolyomu aç"],
  ] as const)("uses the %s labels and approved links", async (locale, title) => {
    vi.mocked(getLocale).mockResolvedValue(locale);
    const page = await LoginPage({
      searchParams: Promise.resolve({ layout: "creator", next: "//wrong.example" }),
    });
    const html = renderToStaticMarkup(page);
    expect(html).toContain(title);
    expect(html).toContain('action="/auth/google?layout=creator"');
    expect(html).toContain('action="/auth/session"');
    expect(html).toContain('href="https://studio.example.test/auth/privacy"');
    expect(html).not.toContain("wrong.example");
  });
});
