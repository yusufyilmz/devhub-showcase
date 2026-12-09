import { sanitize } from "storybook/internal/csf";
import { formatCsf, loadCsf } from "storybook/internal/csf-tools";
import type { Indexer } from "storybook/internal/types";
import type { Plugin } from "vite";

import { sectionLibrary } from "./section-library.ts";

const overviewFile = "/src/section-library.stories.tsx";

const linkedStories = sectionLibrary.flatMap((category) =>
  category.families.flatMap((family) => family.stories ?? []),
);

export function preserveSectionStoryIds(): Plugin {
  return {
    enforce: "pre",
    name: "section-library-story-ids",
    transform(code, id) {
      const file = (id.split("?", 1)[0] ?? "").replaceAll("\\", "/");
      const story = linkedStories.find(({ file: source }) => file.endsWith(`/src/${source}`));
      if (!story) return;

      const [metaId] = story.storyId.split("--", 1);
      if (!metaId) return;

      // The preview derives IDs from the indexed title unless CSF has an explicit meta ID.
      const csf = loadCsf(code, { fileName: file, makeTitle: () => metaId }).parse();
      const [meta] = csf.objects({ stories: false });
      if (!meta || meta.getValue(["id"])) return;
      meta.set(["id"], metaId);
      if (csf.changed) return formatCsf(csf, { sourceMaps: true });
    },
  };
}

function libraryTitle(file: string, exportName: string) {
  const path = file.replaceAll("\\", "/");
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
