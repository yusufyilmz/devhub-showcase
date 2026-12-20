import { describe, expect, it, vi } from "vitest";

import { readBoundedBody } from "./read-body.ts";

describe("bounded request body", () => {
  it("cancels a chunked body immediately when it crosses the limit despite a short declared length", async () => {
    const cancel = vi.fn();
    const body = new ReadableStream<Uint8Array>({
      cancel,
      start(controller) {
        controller.enqueue(new Uint8Array([0, 1]));
        controller.enqueue(new Uint8Array([2, 3]));
      },
    });
    const init = {
      body,
      duplex: "half" as const,
      headers: { "content-length": "1" },
      method: "POST",
    };
    const request = new Request("https://example.test", init);
    expect(await readBoundedBody(request, 3)).toBeNull();
    expect(cancel).toHaveBeenCalledOnce();
    expect(body.locked).toBe(false);
  });
  it("preserves the exact bytes at the boundary", async () => {
    const bytes = new Uint8Array([0, 128, 255, 1]);
    expect(
      await readBoundedBody(
        new Request("https://example.test", { body: bytes, method: "POST" }),
        4,
      ),
    ).toEqual(bytes);
  });
});
