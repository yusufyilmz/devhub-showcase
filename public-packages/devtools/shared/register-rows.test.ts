import { describe, expect, it } from "vitest";

import { registerRows } from "../design/figma/register-rows.ts";

describe("Figma register rows", () => {
  it.each(["", "\n"])("preserves trailing empty fields with suffix %j", (suffix) => {
    const csv = `record,figma_nodes,export,source,code_connect\nfamily,3:5,SampleWidget,,${suffix}`;
    expect([...registerRows(csv)]).toEqual([
      ["record", "figma_nodes", "export", "source", "code_connect"],
      ["family", "3:5", "SampleWidget", "", ""],
    ]);
  });

  it("keeps a quoted multiline field intact before the last empty field", () => {
    expect([...registerRows('"Button, ""primary""\nlarge",')]).toEqual([
      ['Button, "primary"\nlarge', ""],
    ]);
  });

  it("does not add a field to a complete row or create a row for empty input", () => {
    expect([...registerRows('family,3:5,""')]).toEqual([["family", "3:5", ""]]);
    expect([...registerRows("")]).toEqual([]);
  });

  it("rejects an unterminated quoted field ending in a comma", () => {
    expect(() => [...registerRows('family,"Button,')]).toThrow(SyntaxError);
  });
});
