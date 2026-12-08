// Run "node audit-duplicate-components.cjs" to print the read-only use_figma script.
// The connected file is the scope. The returned JSON contains IDs for human review.
function normalize(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .replace(/^my\s*dev\s*studio\s*\/\s*/, "")
    .replace(/(?:\s*\(\s*copy(?:\s+\d+)?\s*\)|\s+copy(?:\s+\d+)?)$/i, "")
    .replace(/[^a-z0-9\p{L}]+/gu, " ")
    .trim();
}

// biome-ignore lint/complexity/noExcessiveCognitiveComplexity: script
function findCandidates(rows) {
  const groups = new Map();
  function add(reason, bucket, row) {
    if (!bucket) return;
    const k = `${reason}:${bucket}`;
    if (!groups.has(k)) groups.set(k, { bucket, members: [], reason });
    groups.get(k).members.push(row);
  }
  for (const row of rows) {
    const leaf = normalize(row.name.split("/").pop());
    add("normalized name", normalize(row.name), row);
    if (
      !row.icon &&
      !row.artwork &&
      leaf &&
      !/^(?:item|content|label|header|footer|icon|tile|body|default|section|button|card|row|group|list|part|control|root|layouts)$/.test(
        leaf,
      )
    ) {
      add("shared final name", leaf, row);
    }
    if (row.anatomy) add("matching sampled structure", row.anatomy, row);
    // Functional overlap is a review hint even when two components look different.
    const role = leaf.match(
      /(?:^| )(carousel|pagination|lightbox|file upload|theme picker|command palette|date picker|color picker|dropdown menu)$/,
    );
    if (role && !row.icon && !row.artwork) add("same control role", role[1], row);
  }
  const found = new Map();
  for (const group of groups.values()) {
    if (group.members.length < 2) continue;
    const key = group.members
      .map((n) => n.id)
      .sort()
      .join("|");
    if (!found.has(key))
      found.set(key, {
        members: group.members.map(({ id, name, page, variants }) => ({
          id,
          name,
          page,
          variants,
        })),
        reasons: [],
      });
    const detail =
      group.reason === "matching sampled structure"
        ? group.reason
        : `${group.reason} (${group.bucket})`;
    found.get(key).reasons.push(detail);
  }
  return [...found.values()].sort((a, b) => {
    const rank = (g) =>
      g.reasons.some((r) => r.startsWith("normalized name"))
        ? 0
        : g.reasons.includes("matching sampled structure")
          ? 1
          : 2;
    return rank(a) - rank(b) || a.members[0].name.localeCompare(b.members[0].name);
  });
}

// biome-ignore lint/complexity/noExcessiveCognitiveComplexity: script
async function audit(figma) {
  const rows = [];
  const pages = [];
  const activePageIds = new Set();
  const hiddenOwner =
    /^[._]|^(?:archive(?:d)?|retired|working cop(?:y|ies)|temporary)(?:\s|[/:·-]|$)/i;
  const counts = {
    historicalPages: 0,
    privateOrHistoricalMasters: 0,
    trackerPages: 0,
    variantChildren: 0,
  };
  // Compare authored layout, ignoring names of the master itself. Cap traversal
  // at three levels, stop at nested instances, and skip vector-only icon scans.
  function anatomy(n, depth) {
    const result = [n.type, n.name, Math.round(n.width), Math.round(n.height)];
    if (n.type === "INSTANCE" || n.type === "TEXT" || !depth || !n.children) return result;
    result.push(
      n.layoutMode || "",
      n.children.map((c) => anatomy(c, depth - 1)),
    );
    return result;
  }
  for (const p of figma.root.children) {
    if (/^(?:9[0-9])(?:[.\s·-]|$)/.test(p.name)) {
      counts.historicalPages++;
      continue;
    }
    await p.loadAsync();
    if (
      p.children.some((n) => n.name === "Component Tracker Report") &&
      p.children.some((n) => n.name === "Local" || n.name === "Library" || n.name === "Detached")
    ) {
      counts.trackerPages++;
      continue;
    }
    activePageIds.add(p.id);
    const nodes = p.findAllWithCriteria({ types: ["COMPONENT", "COMPONENT_SET"] });
    const start = rows.length;
    for (const n of nodes) {
      if (n.parent.type === "COMPONENT_SET") {
        counts.variantChildren++;
        continue;
      }
      let hidden = false;
      for (let a = n; a && a !== p; a = a.parent) {
        if (hiddenOwner.test(a.name)) hidden = true;
      }
      if (hidden) {
        counts.privateOrHistoricalMasters++;
        continue;
      }
      const variants =
        n.type === "COMPONENT_SET" ? n.children.filter((c) => c.type === "COMPONENT") : [];
      const representative = variants[0] || n;
      const children = representative.children || [];
      let structure = "";
      if (
        children.length >= 2 &&
        !/UI\s*\/\s*Icons\b/i.test(p.name) &&
        children.some((c) => ["FRAME", "TEXT", "INSTANCE", "SLOT"].includes(c.type))
      ) {
        structure = JSON.stringify([
          n.type,
          variants.length,
          representative.width,
          representative.height,
          representative.layoutMode,
          children.map((c) => anatomy(c, 2)),
        ]);
      }
      rows.push({
        anatomy: structure,
        artwork: /\/\s*artwork\s*\//i.test(n.name),
        icon: /^icon\//i.test(n.name),
        id: n.id,
        name: n.name,
        page: p.name,
        variants: variants.length,
      });
    }
    pages.push({ masters: rows.length - start, page: p.name });
  }
  const candidates = findCandidates(rows);
  const byId = new Map(rows.map((n) => [n.id, n]));
  const inspected = new Map();
  for (const id of new Set(candidates.flatMap((g) => g.members.map((m) => m.id)))) {
    const n = await figma.getNodeByIdAsync(id);
    const variants =
      n.type === "COMPONENT_SET" ? n.children.filter((c) => c.type === "COMPONENT") : [n];
    const owners = new Set();
    let placements = 0;
    for (const variant of variants) {
      for (const instance of await variant.getInstancesAsync()) {
        let ownerId;
        let excluded = false;
        for (let a = instance.parent; a && a.type !== "DOCUMENT"; a = a.parent) {
          if (
            a.type === "INSTANCE" ||
            hiddenOwner.test(a.name) ||
            (a.type === "PAGE" && !activePageIds.has(a.id))
          ) {
            excluded = true;
            break;
          }
          if (!ownerId && byId.has(a.id)) ownerId = a.id;
        }
        if (!excluded) {
          placements++;
          if (ownerId) owners.add(ownerId);
        }
      }
    }
    inspected.set(id, { owners, placements });
  }
  for (const g of candidates) {
    for (const m of g.members) {
      const use = inspected.get(m.id);
      m.directLocalPlacements = use.placements;
      m.usedInsideGroupMembers = g.members
        .filter((other) => use.owners.has(other.id))
        .map((other) => other.id);
    }
  }
  return { activeMasters: rows.length, candidates, excluded: counts, file: figma.root.name, pages };
}

if (require.main === module) {
  console.log(
    [normalize, findCandidates, audit].map((fn) => fn.toString()).join("\n\n") +
      "\nreturn await audit(figma);",
  );
}
module.exports = { audit, findCandidates, normalize };
