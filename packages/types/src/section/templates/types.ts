import type { SavedSectionTemplate } from "../section-templates";

/** Outcome of a private template library load or save; failures carry a user-facing message. */
export type SectionLibraryResult =
  | { ok: true; revision: number; templates: SavedSectionTemplate[] }
  | { ok: false; error: string };
