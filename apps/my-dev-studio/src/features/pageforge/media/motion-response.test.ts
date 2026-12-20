import { describe, expect, it } from "vitest";

import { motionResponse } from "./motion-response";

const data = Buffer.from("0123456789").toString("base64");

describe("Motion responses", () => {
  it("never caches and does not leak metadata for missing or revoked pairs", () => {
    const missing = motionResponse(null, "bytes=0-1");
    expect(missing.status).toBe(404);
    expect(missing.headers.has("content-range")).toBe(false);
    expect(missing.headers.get("cache-control")).toContain("no-store");
  });
  it.each([
    ["bytes=0-1", "01"],
    ["bytes=7-", "789"],
    ["bytes=-3", "789"],
    ["bytes=8-99", "89"],
  ])("serves single ranges %s", async (range, expected) => {
    const response = motionResponse(data, range);
    expect(response.status).toBe(206);
    expect(response.headers.get("content-type")).toBe("video/mp4");
    expect(response.headers.get("content-length")).toBe(String(expected.length));
    expect(response.headers.get("content-range")).toContain("/10");
    expect(await response.text()).toBe(expected);
  });
  it("serves the complete file without a range", async () => {
    const response = motionResponse(data, null);
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("0123456789");
  });
  it.each(["bytes=0-1,4-5", "bytes=-0", "bytes=4-1", "bytes=11-", "bytes=x"])(
    "rejects invalid ranges %s",
    (range) => {
      const response = motionResponse(data, range);
      expect(response.status).toBe(416);
      expect(response.headers.get("content-range")).toBe("bytes */10");
    },
  );
});
