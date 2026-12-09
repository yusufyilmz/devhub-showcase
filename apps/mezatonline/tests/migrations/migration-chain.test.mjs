import { readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { inspectMigrationNames, recordedHostedBaseline } from "./migration-chain.mjs";

const migrations = join(fileURLToPath(new URL("../..", import.meta.url)), "supabase/migrations");

describe("migration chain", () => {
  it("rejects a duplicate or out-of-order version", () => {
    const broken = inspectMigrationNames([
      "20261121125918_auction_closing_schedule.sql",
      "20261121125753_auction_pilot.sql",
      "20261121125753_auction_pilot.sql",
    ]);
    expect(broken.ordered).toBe(false);
    expect(broken.duplicateVersions).toEqual(["20261121125753"]);
  });

  it("rejects a filename that is not a timestamped migration", () => {
    expect(inspectMigrationNames(["notes.sql"]).invalid).toEqual(["notes.sql"]);
  });

  it("keeps the checked-in chain ordered and headed by the recorded hosted baseline", () => {
    const names = readdirSync(migrations)
      .filter((name) => name.endsWith(".sql"))
      .sort();
    const report = inspectMigrationNames(names);
    expect(report.invalid).toEqual([]);
    expect(report.duplicateVersions).toEqual([]);
    expect(report.ordered).toBe(true);
    expect(names.slice(0, recordedHostedBaseline.length)).toEqual(recordedHostedBaseline);
    expect(report.versions).toHaveLength(names.length);
  });
});
