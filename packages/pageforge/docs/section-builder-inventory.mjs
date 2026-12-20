// Run from the repository root with full history. See section-builder-inventory.md.
import { deepStrictEqual, ok, strictEqual } from "node:assert";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { basename, posix } from "node:path";

import { assignComparisons } from "./section-comparisons.mjs";

const base = "a33ccfe5437571806ff13a9ce8904a226191031d";
const review = "d940422f0ab7485ef046df422ce9f1a57ee58cb9";
const final = "6131d196ee6b4f9bb6c83f30af8e6264f97c07bd";
const merge = "a14674ad32a9bea4099e0fffcc88d6e2b7b5003d";
// The pinned revisions predate the move to public-packages/ui. Keep their original paths here.
const root = "packages/ui/src/sections/";
const portfolio = "packages/pageforge/src/editor/portfolio/";
const read = (file) => readFileSync(file, "utf8");
const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 })
    .trimEnd()
    .split("\n");
const digest = (paths) =>
  createHash("sha256")
    .update(`${[...paths].sort().join("\n")}\n`)
    .digest("hex");

function changes(revision) {
  return new Map(
    git("diff", "--name-status", "-M50%", "-l0", base, revision).map((line) => {
      const [status, from, to] = line.split("\t");
      return [to ?? from, { previous: to ? from : undefined, status }];
    }),
  );
}
const draft = changes(review);
const merged = changes(final);
deepStrictEqual(git("show", "-s", "--format=%P", merge), [`${base} ${final}`]);
deepStrictEqual([draft.size, merged.size], [821, 849]);
// GitHub PR #233 file API and Notion source inventory. Sorted UTF-8 paths, each ending in LF.
strictEqual(
  digest(merged.keys()),
  "22af99f647629c76e8c473b8577fec3671957df06f27879b9841efa7f9ef6f90",
);
ok([...draft.keys()].every((path) => merged.has(path)));

function role(path) {
  if (!path.startsWith(root)) return "outside sections";
  if (path.endsWith(".figma.ts")) return "mapping";
  if (path.endsWith(".stories.tsx")) return "story";
  if (/\.test\.tsx?$/.test(path)) return "test";
  if (/\/index\.tsx?$/.test(path)) return "entry point";
  if (path.endsWith(".tsx")) return "implementation";
  if (path.endsWith(".css")) return "style";
  if (path.endsWith(".svg")) return "asset";
  return "support";
}
const changesAfterReview = new Set(git("diff", "--name-only", review, final));
const paths = [...merged].map(([path, { status, previous }]) => ({
  changedAfterReview: changesAfterReview.has(path),
  current: status === "D" ? null : path,
  final: status,
  lineage: [],
  path,
  previous,
  review: draft.get(path)?.status,
  role: role(path),
}));
// Follow each integration step. A direct diff misses the temporary ui_old paths.
const tracked = new Map(paths.filter((row) => row.current).map((row) => [row.path, row]));
let commit;
for (const line of git(
  "log",
  "--first-parent",
  "--reverse",
  "--name-status",
  "-M50%",
  "-l0",
  "--format=!%H",
  `${merge}..HEAD`,
)) {
  if (line.startsWith("!")) commit = line.slice(1);
  const [status, from, to] = line.split("\t");
  const row = tracked.get(from);
  if (!row || (status !== "D" && !status.startsWith("R"))) continue;
  tracked.delete(from);
  row.lineage.push({ commit, to: to ?? null });
  row.current = to ?? null;
  if (to) tracked.set(to, row);
}
// Compare the current checkout to HEAD without attributing local moves to a commit.
for (const line of git("diff", "--name-status", "--diff-filter=R", "-M50%", "-l0", "HEAD")) {
  const [, from, to] = line.split("\t");
  const row = tracked.get(from);
  if (!row) continue;
  row.lineage.push({ to, workingTree: true });
  row.current = to;
}
for (const row of paths) {
  row.disposition = !row.current
    ? row.final === "D"
      ? "removed in PR"
      : "removed later"
    : !existsSync(row.current)
      ? "missing in checkout"
      : row.current === row.path
        ? "same path"
        : "renamed";
}
const sources = paths.filter((row) => row.role === "implementation" && row.final !== "D");
const removed = paths.filter((row) => row.role === "implementation" && row.final === "D");
deepStrictEqual([sources.length, removed.length], [232, 8]);
strictEqual(
  digest(sources.map((row) => row.path)),
  "b2b2ebdcc0b3984937acead5d12bc89defce16e7d1b59e6a1a7c0fba9196c1f5",
);
for (const row of removed) {
  row.candidates = sources
    .filter((s) => basename(s.path) === basename(row.path))
    .map((s) => s.path);
  strictEqual(row.candidates.length, 1);
}

// Join the original catalog by mapping file, then by the explicit source metadata.
// Several layouts use the same component, so filename matching alone loses masters.
const headers = new Map();
for (const line of git("grep", "-E", "^// (url|source|component)=", final, "--", root)) {
  const [, file, key, value] = line.match(/^[^:]+:([^:]+):\/\/ (\w+)=(.*)$/);
  if (!headers.has(file)) headers.set(file, {});
  headers.get(file)[key] = value;
}
const families = [];
let owner;
let name;
for (const line of git(
  "grep",
  "-h",
  "-E",
  "^(# |### |\\[Figma family\\]|\\| .*\\.figma\\.ts)",
  review,
  "--",
  ".agents/plans/figma-section-catalog/*.md",
)) {
  if (line.startsWith("# 03.")) owner = line.slice(2);
  if (line.startsWith("### ")) name = line.slice(4);
  if (line.startsWith("[Figma family]")) {
    const [, id, dir] = line.match(/node-id=([\d-]+).*?(packages\/ui\/src\/sections\/[^@]+\/)/);
    families.push({ dir, id, masters: [], name, owner });
  }
  if (!line.startsWith("| ")) continue;
  const [, label, id, file] = line.match(
    /^\| \[(.*?)\].*?node-id=([\d-]+).*?\((?:\.\.\/)+(packages\/ui\/src\/sections\/[^)]+\.figma\.ts)\)/,
  );
  const { url, source, component } = headers.get(file);
  ok(url.endsWith(`node-id=${id}`) && source.startsWith(families.at(-1).dir), file);
  const [, kind, count] = line.match(/\| (Component|Variant set) \|.*Verified \((\d+) snippets?\)/);
  families.at(-1).masters.push({
    component,
    file,
    historicalSnippets: Number(count),
    id,
    kind,
    label,
    source,
    variantReview: "Not verified",
  });
}
families.sort((a, b) => a.owner.localeCompare(b.owner));
const masters = families.flatMap((f) => f.masters);
const direct = new Set(masters.map((m) => m.source));
strictEqual(new Set(families.map((f) => f.id)).size, 79);
strictEqual(new Set(masters.map((m) => m.id)).size, 142);
ok(masters.every((m) => draft.has(m.file)));
deepStrictEqual(
  [new Set(families.map((f) => f.owner)).size, families.length, masters.length, direct.size],
  [15, 79, 142, 134],
);
strictEqual(digest(direct), "a6b5b836d245f7dd5544b572b5a782a2ca1e519c666a68b3f05da726d81b47c7");
// Notion's family register lists category, family, master count and source directory.
strictEqual(
  digest(families.map((f) => [f.owner, f.name, f.masters.length, f.dir].join("|"))),
  "0ab55c20cd5a0b53fcd04519e94aa8a340d37d21e0cfefd0afbaf5c9f98a85ca",
);
const mappings = paths.filter((row) => row.role === "mapping" && row.final !== "D");
for (const row of mappings) {
  row.mapping = headers.get(row.path);
  row.catalog = masters.some((m) => m.file === row.path);
}
deepStrictEqual(
  mappings
    .filter((m) => !m.catalog)
    .map((m) => basename(m.path))
    .sort(),
  ["BlogPageSection.figma.ts", "SectionFrame.figma.ts"],
);

// Inspect literals in this pinned archive without evaluating template or story code.
// Each enum is one property on a specific instance. Multiplying property choices would
// invent variants, e.g. every nested checkbox state at every possible viewport.
const archive = new Map();
for (const line of git("grep", "-e", "^", final, "--", `${root}*.figma.ts`)) {
  const [, file, body] = line.match(/^[^:]+:([^:]+):(.*)$/);
  archive.set(file, `${archive.get(file) ?? ""}${body}\n`);
}
for (const row of mappings) {
  const code = archive.get(row.path);
  const fields = [...code.matchAll(/(\w+)\.getEnum\("([^"]+)", \{([^{}]*)\}\)/g)];
  strictEqual(fields.length, code.split(".getEnum(").length - 1, row.path);
  row.properties = fields.map((match) => {
    const [, instance, property, choices] = match;
    const option = /("[^"]+"|\w+): ("[^"]*"|true|false|\d+|undefined),?/g;
    const values = [...choices.matchAll(option)].map(([, name, literal]) => ({
      label: name.replace(/^"|"$/g, ""),
      literal,
      variantReview: "Not verified",
    }));
    ok(values.length && !choices.replace(option, "").trim(), row.path);
    return {
      instance,
      line: code.slice(0, match.index).split("\n").length,
      property,
      values,
    };
  });
  // Read the complete string, including labels like "Show copy (proposal)".
  row.switches = [...code.matchAll(/(\w+)\.getBoolean\(("[^"]+"|`[^`]+`)\)/g)].map((match) => ({
    instance: match[1],
    line: code.slice(0, match.index).split("\n").length,
    name: match[2],
    variantReview: "Not verified",
  }));
  strictEqual(row.switches.length, code.split(".getBoolean(").length - 1, row.path);
}
const catalogMappings = mappings.filter((m) => m.catalog);
const properties = catalogMappings.flatMap((m) => m.properties);
const variants = {
  booleanReads: catalogMappings.flatMap((m) => m.switches).length,
  enumChoices: properties.flatMap((p) => p.values).length,
  enumReads: properties.length,
  historicalSnippets: masters.reduce((sum, m) => sum + m.historicalSnippets, 0),
  sets: masters.filter((m) => m.kind === "Variant set").length,
};
deepStrictEqual(variants, {
  booleanReads: 85,
  enumChoices: 237,
  enumReads: 90,
  historicalSnippets: 534,
  sets: 133,
});

// Evidence of an import or a starter is deliberately separate from behavior and design checks.
const renderer = read(`${portfolio}sections/RenderSection.tsx`);
const imports = new Map(
  [...renderer.matchAll(/import \{ (\w+) \} from "\.\/([^"]+)"/g)].map(([, symbol, file]) => [
    symbol,
    `${portfolio}sections/${file}.tsx`,
  ]),
);
const adapters = [...renderer.matchAll(/^ {2}"?([\w-]+)"?: (\w+),$/gm)].map(([, key, symbol]) => ({
  file: imports.get(symbol),
  key,
}));
ok(adapters.length && adapters.every((a) => a.file && existsSync(a.file)));
const starters = read("packages/pageforge/src/sections/catalog.ts");
const originalNames = [...starters.matchAll(/^ {2}"([^"]+)",$/gm)].map(([, label]) => label);
const catalog = read("packages/pageforge/src/sections/catalog-recipes.ts");
const recipeList = catalog.match(/const recipes: Recipe\[\] = \[([\s\S]*?)\];/)[1];
function entries(list, sourceFile) {
  const found = [...list.matchAll(/\{[^{}]*\bsource: "([^"]+)"[^{}]*\}/g)];
  strictEqual(found.length, [...list.matchAll(/\bsource:/g)].length, sourceFile);
  return found.map(([recipe, key]) => ({
    key,
    name: recipe.match(/kind: "([^"]+)"/)[1],
    sourceFile,
  }));
}
const recipes = entries(recipeList, "catalog-recipes.ts");
// Explicit story provenance for authored examples outside the current renderer registry.
// The coaching starter has no historical workout or training log counterpart.
const archivedStories = {
  "about-editorial": "AboutSection",
  "about-personal": "AboutMeSection",
  "asymmetric-gallery": "ProjectsLayouts",
  "career-history": "ExperienceSection",
  "case-index": "ProjectsLayouts",
  "case-study": "CaseStudySection",
  contributors: "TeamLayouts",
  courses: "ResearchTeachingSection",
  diploma: "EducationSection",
  "editorial-services": "ServicesSection",
  events: "EventListingsSection",
  "featured-collection": "ProjectsLayouts",
  "featured-program": "ProgramsSection",
  "featured-project": "ProjectsSection",
  "field-notes": "AboutSection",
  "hero-editorial": "HeroLayouts",
  "hero-photography": "HeroLayouts",
  "hero-showcase": "HeroSection",
  "hero-split": "HeroLayouts",
  "hero-summary": "SummarySection",
  languages: "Languages",
  programs: "ProgramsSection",
  "project-index": "ProjectsSection",
  "project-offers": "OfferComparisonSection",
  publications: "TimelineLayouts",
  releases: "TimelineLayouts",
  research: "ResearchTeachingSection",
  "role-dossier": "ExperienceSection",
  "service-cards": "ServicesSection",
  "service-index": "ServicesSection",
  "service-packages": "ServicesSection",
  "skill-accordion": "SkillsRenderers",
  "skill-cards": "SkillsRenderers",
  "skill-groups": "SkillSection",
  "skill-list": "SkillsRenderers",
  speakers: "TeamLayouts",
  "subscription-tiers": "PricingLayouts",
  "training-programmes": "PricingLayouts",
  "weekly-sessions": "EventScheduleSection",
  workshop: "OfferComparisonSection",
};
const comparisonStories = {
  "Plan comparison": "PlansSection",
  "Pricing comparison": "PricingSection",
};
for (const recipe of recipes) {
  if (["programme", "subscription", "tickets"].includes(recipe.key)) {
    recipe.modeledOn = "plans";
  }
  const story = comparisonStories[recipe.name] ?? archivedStories[recipe.key];
  if (!story) continue;
  const matches = paths.filter(
    (p) =>
      p.final !== "D" &&
      basename(p.path) === `${story}.stories.tsx` &&
      (story !== "ProjectsSection" || p.path.includes("/project-section/")),
  );
  strictEqual(matches.length, 1, story);
  recipe.story = matches[0].path;
}
ok(recipes.length && starters.includes("catalogRecipes("));
// Public samples have independent, literal family keys. No app data or provider is inferred.
const samples = [];
for (const [file, name] of [
  ["public-examples.ts", "publicEditorialRecipes"],
  ["sample-content.ts", "sampleRecipes"],
]) {
  ok(recipeList.includes(`...${name}`), name);
  const list = read(`packages/pageforge/src/sections/${file}`)
    .split(`export const ${name} = [`)[1]
    .split("] as const")[0];
  for (const sample of entries(list, file)) {
    const slug = sample.key === "weekly-planner" ? "task-planner" : sample.key;
    const family = families.find((f) => basename(f.dir) === slug);
    ok(family, sample.key);
    samples.push({ ...sample, family: family.id });
  }
}
// Register each authored layout once. Do not equate example content with a live integration.
const variationFamilies = {
  "Article Content": ["Photo essay"],
  "Article intro · Reading layout": ["Reading layout"],
  "Assistant Conversation": ["Visitor conversation"],
  "Booking Link": ["Availability and booking"],
  "Cart & Checkout": ["Inline basket", "Basket and payment"],
  "Chat Welcome": ["Visitor welcome"],
  "Collection Grid": ["Editorial collections", "Filtered shop grid"],
  "Contact Form": ["Project inquiry", "Inline inquiry"],
  "Contact Information": ["Opening hours", "Visit details"],
  "Credentials & Recognition": ["Credentials"],
  "Custom Content": ["Studio notebook", "Specimen board"],
  "Event Schedule": ["Two-day schedule"],
  FAQ: ["FAQ with introduction", "Reversed FAQ"],
  "Fitness Metrics": ["Fitness dashboard"],
  "Fitness Week": ["Training and meals"],
  Gallery: [
    "Collection showcase",
    "Artwork mosaic",
    "Artwork masonry",
    "Artwork cards",
    "Artwork carousel",
  ],
  Hero: ["Video hero", "GIF hero", "Countdown hero"],
  "Job Listings": ["Compact job index", "Public role cards", "Public role index"],
  Menu: ["Featured menu", "Menu by course"],
  "Posts Grid": ["Featured article", "Issue index", "Filtered index"],
  "Project facts · Case study": ["Project facts row", "Project facts stack"],
  "Property Listings": ["Search hero", "Searchable listings"],
  "Research & Teaching": ["Course curriculum"],
  "Rich Text": ["Pull quote essay"],
  "Social Links": ["Business links", "Creator links", "Musician links"],
  Stats: ["Metric index"],
  "Task Planner": ["Task grid", "Focus session", "Compact agenda"],
  Timeline: ["Current milestone"],
  Workout: ["Workout focus", "Working set"],
};
const layoutFiles = {
  "catalog-variations.ts": "catalogVariations",
  "editorial-layouts.ts": "editorialLayouts",
  "motion-layouts.ts": "motionLayouts",
  "search-layouts.ts": "searchLayouts",
  "time-layouts.ts": "timeLayouts",
};
const variations = Object.keys(layoutFiles).flatMap((file) =>
  [...read(`packages/pageforge/src/sections/${file}`).matchAll(/\bpreset\(\s*"([^"]+)"/g)].map(
    ([, name]) => name,
  ),
);
for (const name of Object.values(layoutFiles)) ok(starters.includes(`${name}(`), name);
deepStrictEqual(variations.toSorted(), Object.values(variationFamilies).flat().toSorted());
strictEqual(new Set(variations).size, variations.length);
for (const name of Object.keys(variationFamilies))
  ok(
    families.some((f) => f.name === name),
    name,
  );

const checkout = git("ls-files", "--", "packages", "apps", "public-packages");
// Use the built index only when requested. A file with the same basename is a
// comparison candidate, even if an export also has the same name.
const index = process.argv.includes("--storybook")
  ? Object.values(JSON.parse(read("apps/storybook-app/storybook-static/index.json")).entries)
  : null;
const storyFiles = paths.filter((s) => s.role === "story" && s.final !== "D");
const byPath = new Map(storyFiles.map((s) => [s.path, s]));
for (const file of storyFiles) {
  file.family = families.find((f) => file.path.startsWith(f.dir))?.id;
  file.candidates = file.current
    ? [file.current]
    : checkout.filter((p) => basename(p) === basename(file.path));
  file.stories = [];
}
for (const line of git("grep", "-n", "^export const ", final, "--", `${root}*.stories.tsx`)) {
  const [, file, number, name] = line.match(/^[^:]+:([^:]+):(\d+):export const (\w+)\b/);
  const row = byPath.get(file);
  if (!row) continue; // Already present on the base and outside PR #233.
  const matches = index
    ?.filter(
      (s) =>
        s.type === "story" &&
        s.exportName === name &&
        row.candidates.some((path) => s.importPath === `../../${path}`),
    )
    .map((s) => s.id);
  row.stories.push({ line: Number(number), matches, name, variantReview: "Not verified" });
}
const stories = storyFiles.flatMap((f) => f.stories);
deepStrictEqual([storyFiles.length, stories.length], [131, 417]);
ok(storyFiles.every((f) => f.stories.length));
const support = {
  "faq.tsx": "apps/my-dev-studio/src/features/platform/home/sections/HomeFAQSection.tsx",
  "hero.tsx": "apps/my-dev-studio/src/features/platform/home/sections/HomeHeroSection.tsx",
  "renderers.tsx": `${portfolio}sections/RenderSection.tsx`,
  "section-content-frame.tsx": `${portfolio}sections/frame/section-frame.tsx`,
};
for (const row of sources) {
  row.variantReview = "Not verified";
  row.family = families.find((f) => row.path.startsWith(f.dir))?.id;
  row.class = !row.family
    ? "support"
    : direct.has(row.path)
      ? "direct"
      : row.path.endsWith("/BlogPageSection.tsx")
        ? "extra blog mapping"
        : "other family source";
  if (!row.current)
    row.candidates = support[basename(row.path)]
      ? [support[basename(row.path)]]
      : checkout.filter((p) => basename(p) === basename(row.path));
  const targets = row.current ? [row.current] : row.candidates;
  row.aliases = adapters.filter((a) => targets.includes(a.file)).map((a) => a.key);
}
strictEqual(sources.filter((s) => s.class === "support").length, 6);
const recipeGroups = {
  "authored sample": "@internal/pageforge/sections",
  "authored starter": "@internal/pageforge/sections",
  "portfolio renderer": "@internal/pageforge/portfolio/ui",
  "retained source": "@internal/pageforge/portfolio/section-catalog",
};
for (const family of families) {
  const members = sources.filter((s) => s.family === family.id);
  ok(members.length > 0, family.dir);
  family.sources = members.map((s) => s.path);
  family.storyFiles = storyFiles.filter((s) => s.family === family.id).map((s) => s.path);
  family.traced = members.filter((s) => s.current).length;
  family.aliases = members.flatMap((s) => s.aliases);
  family.recipes = recipes.filter(
    (recipe) =>
      family.aliases.includes(recipe.modeledOn ?? recipe.key) ||
      recipe.story?.startsWith(family.dir),
  );
  family.variations = variationFamilies[family.name] ?? [];
  family.samples = samples.filter((s) => s.family === family.id);
  family.starters = originalNames.filter((label) => family.name === label);
  family.evidence =
    family.recipes.length || family.starters.length || family.variations.includes("Project inquiry")
      ? "authored starter"
      : family.samples.length
        ? "authored sample"
        : family.aliases.length
          ? "portfolio renderer"
          : family.traced
            ? "retained source"
            : "unresolved";
  family.consumer =
    family.name === "Reviews" && family.evidence === "retained source"
      ? "@/features/pageforge/portfolios/review-section"
      : (recipeGroups[family.evidence] ?? null);
}
const scope = paths.filter((s) => s.path.startsWith(root));
const reviewed = scope.filter((s) => s.review);
deepStrictEqual(
  [reviewed.length, scope.length, paths.filter((s) => s.previous).length],
  [752, 753, 447],
);
function tally(rows, key) {
  const counts = {};
  for (const row of rows) counts[row[key]] = (counts[row[key]] ?? 0) + 1;
  return counts;
}
const names = [
  ...originalNames,
  ...recipes.map((r) => r.name),
  ...samples.map((r) => r.name),
  ...variations,
];
strictEqual(new Set(names).size, names.length);
const comparisons = assignComparisons(families, catalogMappings, new Set(names));
// A component set can move into a library or be consolidated without preserving
// the old parent ID. Keep each child and property string in the evidence trail.
const observations = read("packages/pageforge/docs/section-native-variants.tsv")
  .trimEnd()
  .split("\n")
  .slice(1);
const byMaster = new Map(masters.map((master) => [master.id.replace("-", ":"), master]));
const owners = new Map(
  [
    ...read("packages/pageforge/docs/section-builder-inventory.md").matchAll(
      /^\| \[(03\.\d+ · [^\]]+)\]\((https:\/\/app\.notion\.com\/p\/[a-f0-9]{32})\)/gm,
    ),
  ].map(([, category, url]) => [category, url]),
);
strictEqual(owners.size, 15);
const observedIds = new Set();
const relocated = { ChapterRow: "chapter", FAQItem: "numbered" };
for (const line of observations) {
  const [original, current, page, id, label] = line.split("\t");
  const master = byMaster.get(original);
  ok(master && page && label && /^\d+:\d+$/.test(id), line);
  ok(!observedIds.has(id), id);
  observedIds.add(id);
  const presentation = relocated[master.component];
  if (presentation) ok(label.includes(`Presentation=${presentation}`), line);
  strictEqual(current, presentation ? "220:2800" : original, line);
  master.native ??= { current, page, variants: [] };
  strictEqual(master.native.page, page);
  master.native.variants.push({ id, label });
}
for (const family of families) {
  family.ownerUrl = owners.get(family.owner);
  ok(family.ownerUrl, family.owner);
  const catalog = [
    ...family.starters,
    ...family.recipes.map((r) => r.name),
    ...family.samples.map((r) => r.name),
    ...family.variations,
  ];
  ok(catalog.length, family.name);
  for (const master of family.masters) {
    strictEqual(master.native?.variants.length, master.historicalSnippets, master.component);
    // Family examples are fallback review candidates, never a parity verdict.
    master.reviewCandidates = master.comparisonTemplates.length
      ? master.comparisonTemplates
      : catalog;
  }
}
// Record additional current library components without treating structural
// helpers and artwork as new authored kinds or changing the historical counts.
const additional = [];
const extraIds = new Set();
const structure = {
  CollectionGrid: "collection-grid",
  "Compatibility / SectionHeader": "section-header",
  ContentGroup: "content-group",
  Section: "section",
  SectionBackground: "section-background",
  "SectionBackground / Presets": "section-background",
  SectionContent: "section-content",
  SectionFooter: "section-footer",
  SectionHeading: "section-heading",
  SplitLayout: "split-layout",
};
const examples = [
  ["Media / Speaker", "Speaker grid"],
  ["Media / Team", "Team"],
  ["Media / Atlas", "Features · Product Bento"],
  ["Sections / Plans", "Plan comparison"],
  ["Sections / Services / Numbered", "Numbered services"],
  ["Sections / Services / Index", "Service index"],
  ["Sections / Services / Package", "Service packages"],
];
const manifest = JSON.parse(read("public-packages/ui/package.json"));
for (const line of read("packages/pageforge/docs/section-library-additions.tsv")
  .trimEnd()
  .split("\n")
  .slice(1)) {
  const [master, name, id, label] = line.split("\t");
  ok(label && !byMaster.has(master) && !observedIds.has(id) && !extraIds.has(id), line);
  extraIds.add(id);
  const example = examples.find(([prefix]) => name.startsWith(prefix))?.[1];
  const subpath = structure[name];
  const source = subpath
    ? posix.join("public-packages/ui", manifest.exports[`./${subpath}`])
    : ["_Section content", "SectionFrame"].includes(name)
      ? support["section-content-frame.tsx"]
      : undefined;
  const owner = example
    ? families.find((f) => f.recipes.some((r) => r.name === example))?.owner
    : "03.00 · Structure & Composition";
  ok(owners.has(owner) && (example ? names.includes(example) : source && existsSync(source)), line);
  additional.push({
    example,
    id,
    label,
    master,
    name,
    ownerUrl: owners.get(owner),
    source,
    variantReview: "Not verified",
  });
}
strictEqual(new Set(additional.map((row) => row.master)).size, 24);
strictEqual(additional.length, 117);
strictEqual(
  Object.values(comparisons).reduce((a, b) => a + b, 0),
  variants.enumChoices,
);
const summary = {
  appStates: tally(
    properties
      .flatMap((p) => p.values.map((v) => v.comparison))
      .filter((c) => c.check === "app state"),
    "coverage",
  ),
  catalog: originalNames.length + recipes.length + samples.length + variations.length,
  checkout: git("rev-parse", "HEAD")[0],
  comparisons,
  draft: draft.size,
  families: tally(families, "evidence"),
  files: tally(scope, "disposition"),
  finalSections: scope.length,
  mappings: tally(mappings, "disposition"),
  masters: masters.length,
  merged: merged.size,
  native: {
    additionalRows: additional.length,
    archived: masters.filter((m) => m.native.page.startsWith("Archive")).length,
    consolidated: masters.filter((m) => relocated[m.component]).length,
    observations: observedIds.size,
    observedOn: "2026-12-19",
  },
  recipes: recipes.length + samples.length,
  removed: removed.length,
  reviewedSections: reviewed.length,
  samples: samples.length,
  sourceRoles: tally(sources, "class"),
  sources: tally(sources, "disposition"),
  stories: stories.length,
  storyCandidates: index ? stories.filter((s) => s.matches.length).length : undefined,
  unmatchedOriginals: originalNames.filter(
    (name) => !families.some((f) => f.starters.includes(name)),
  ),
  unmatchedRecipes: recipes.filter((r) => !families.some((f) => f.recipes.includes(r))),
  unmatchedRenderers: adapters.filter((a) => !families.some((f) => f.aliases.includes(a.key))),
  variants,
  variations: variations.length,
};
const report = process.argv.includes("--json")
  ? { additional, base, families, final, merge, paths, review, summary }
  : summary;
process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
