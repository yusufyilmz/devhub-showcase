const filePattern = /^(\d{14})_[a-z0-9_]+\.sql$/;

export const recordedHostedBaseline = [
  "20261121125753_auction_pilot.sql",
  "20261121125918_auction_closing_schedule.sql",
  "20261121130521_pilot_buyer_access.sql",
];

export function inspectMigrationNames(names) {
  const parsed = names.map((name) => {
    const match = filePattern.exec(name);
    return { name, version: match?.[1] ?? null };
  });
  const versions = parsed.flatMap((entry) => (entry.version ? [entry.version] : []));
  const seen = new Set();
  const duplicateVersions = versions.filter((version) => {
    if (seen.has(version)) return true;
    seen.add(version);
    return false;
  });
  const increasing =
    versions.length === parsed.length &&
    versions.every((version, index) => index === 0 || versions[index - 1] < version);
  return {
    duplicateVersions,
    invalid: parsed.filter((entry) => !entry.version).map((entry) => entry.name),
    ordered: names.join("\n") === [...names].sort().join("\n") && increasing,
    versions,
  };
}
