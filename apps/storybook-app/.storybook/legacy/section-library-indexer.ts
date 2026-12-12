import { sanitize } from "storybook/internal/csf";
import type { Indexer } from "storybook/internal/types";

import { sectionLibrary } from "./section-library.ts";

const overviewFile = "/src/stories/section-library.stories.tsx";

function libraryTitle(file: string, exportName: string) {
  const path = file.replaceAll("\\", "/");
  // The library lists v1 stories only, and v2 reuses some of their relative paths.
  if (path.includes("/packages/ui/")) return;
  if (path.endsWith(overviewFile)) {
    const category = sectionLibrary.find((entry) => entry.overview === exportName);
    return category && `Section Library/${category.name}`;
  }
  for (const category of sectionLibrary) {
    for (const family of category.families) {
      const story = family.stories?.find(
        (entry) =>
          path.endsWith(`/src/${entry.file}`) &&
          (!entry.exportPrefix || exportName.startsWith(entry.exportPrefix)),
      );
      if (story) {
        const familyTitle = `Section Library/${category.name}/${family.name}`;
        return story.label === family.name ? familyTitle : `${familyTitle}/${story.label}`;
      }
    }
  }

  return;
}

export function withSectionLibrary(indexers: Indexer[] = []): Indexer[] {
  return indexers.map((indexer) => ({
    ...indexer,
    async createIndex(file, options) {
      const entries = await indexer.createIndex(file, options);
      return entries.map((entry) => {
        const title = libraryTitle(file, entry.exportName ?? "");
        if (!title) return entry;
        // The sidebar path can change without invalidating existing story and docs URLs.
        const metaId = entry.metaId ?? sanitize(entry.title ?? options.makeTitle());
        return { ...entry, metaId, title };
      });
    },
  }));
}
