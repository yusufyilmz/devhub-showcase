import { describe, expect, it } from "vitest";

import sharp from "sharp";

import { makePageForgeRendition, pageForgeImageLimit } from "./image-rendition";

describe("PageForge image preparation", () => {
  it("turns a bounded raster input into a PNG stripped of source metadata", async () => {
    const jpeg = await sharp({ create: { background: "blue", channels: 3, height: 64, width: 64 } })
      .withExif({ IFD0: { Copyright: "Fixture author" } })
      .jpeg()
      .toBuffer();
    const encoded = await makePageForgeRendition(new File([new Uint8Array(jpeg)], "fixture.jpg"));
    const metadata = await sharp(Buffer.from(encoded, "base64")).metadata();
    expect(metadata).toMatchObject({ format: "png", height: 64, width: 64 });
    expect(metadata.exif).toBeUndefined();
  });

  it("rejects oversized uploads and unsupported vector content", async () => {
    const file = new File([new Uint8Array(pageForgeImageLimit + 1)], "too-large.png");
    await expect(makePageForgeRendition(file)).rejects.toThrow("upload limit");
    const svg = new File(
      ['<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>'],
      "picture.svg",
    );
    await expect(makePageForgeRendition(svg)).rejects.toThrow("still PNG");
  });
});
