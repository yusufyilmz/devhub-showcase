import { isDeepStrictEqual } from "node:util";

import { hostModule } from "../shared/host.ts";
import { settings } from "../shared/settings.ts";
import { code, table } from "./table.ts";

interface Section {
  component: string;
  description?: string;
  notes?: string;
  related?: string[];
}

interface Registry {
  components: Record<string, { columns: string[]; entries: Record<string, string>[] }>;
  otherSections: Section[];
  sections: Record<string, Section>;
  themes: {
    attributes: Record<string, string[]>;
    portfolioAccents: string[];
    presets: { id: string; name: string; description: string }[];
  };
}

export function renderUiCatalogMarkers(template: string, value: unknown, owner: string) {
  if (owner !== settings.uiPackage) throw new Error(`Unsupported registry owner: ${owner}`);
  const registry = value as Registry | undefined;
  const { authorableSectionTypes } = hostModule<{ authorableSectionTypes: string[] }>(
    "@shared/types/section/authorable",
  );
  // A package can show the supported section count without a component inventory.
  if (!registry) {
    return template.replaceAll(
      "<!-- registry:section-count -->",
      String(authorableSectionTypes.length),
    );
  }
  const { themeOptions } = hostModule<{ themeOptions: Record<string, string[]> }>(
    "@shared/ui/theme/appearance",
  );
  const { portfolioAccentIds, portfolioThemes } = hostModule<{
    portfolioAccentIds: string[];
    portfolioThemes: { id: string }[];
  }>("@shared/types/portfolio/themes");
  const checks = [
    ["section IDs", Object.keys(registry.sections).sort(), [...authorableSectionTypes].sort()],
    ["theme IDs", registry.themes.presets.map(({ id }) => id), portfolioThemes.map(({ id }) => id)],
    ["portfolio accents", registry.themes.portfolioAccents, portfolioAccentIds],
    ["theme attributes", registry.themes.attributes, themeOptions],
  ];
  for (const [label, actual, expected] of checks) {
    if (!isDeepStrictEqual(actual, expected)) {
      throw new Error(`UI registry ${label} differ from the supported options in @shared/types.`);
    }
  }

  const columnKey = (title: string) =>
    title
      .toLowerCase()
      .replaceAll(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  const renderSectionTable = () => {
    const rows = [...Object.values(registry.sections), ...registry.otherSections]
      .sort((a, b) => a.component.localeCompare(b.component))
      .map(({ component, related, description, notes }) => [
        [component, ...(related ?? [])].map(code).join(", "),
        description ?? "",
        notes ?? "",
      ]);
    return table(["Section", "Description", "Also exports"], rows);
  };

  const special: Record<string, () => string> = {
    "section-count": () => String(Object.keys(registry.sections).length),
    sections: renderSectionTable,
    "theme-options": () =>
      table(
        ["Attribute", "Values"],
        [
          ...Object.entries(registry.themes.attributes).map(([key, values]) => [
            code(`data-${key}`),
            values.map(code).join(", "),
          ]),
          ["Portfolio accents", registry.themes.portfolioAccents.map(code).join(", ")],
        ],
      ),
    "theme-presets": () =>
      table(
        ["Portfolio theme", "ID", "Description"],
        registry.themes.presets.map(({ name, id, description }) => [name, code(id), description]),
      ),
  };

  return template.replace(/<!-- registry:([\w-]+) -->/g, (_, id: string) => {
    if (Object.hasOwn(special, id)) return special[id]!();
    const group = registry.components[id];
    if (!group) throw new Error(`Unknown catalog group "${id}"`);
    return table(
      group.columns,
      group.entries.map((entry) => group.columns.map((column) => entry[columnKey(column)] ?? "")),
    );
  });
}
