import { describe, expect, it, vi } from "vitest";

import TemplateExample from "./page";

vi.mock(
  import("@/env"),
  () =>
    ({
      env: { MYDEVSTUDIO_ORIGIN: "https://studio.example.test" },
    }) as any,
);

describe("Legacy editor template links", () => {
  it("only sends registered fictional examples to the configured public host", async () => {
    await expect(
      TemplateExample({ params: Promise.resolve({ slug: "lena-park" }) }),
    ).rejects.toMatchObject({
      digest: expect.stringContaining("https://studio.example.test/portfolios/examples/lena-park;"),
    });
    await expect(
      TemplateExample({ params: Promise.resolve({ slug: "not-a-template" }) }),
    ).rejects.toMatchObject({
      digest: expect.stringContaining("404"),
    });
  });
});
