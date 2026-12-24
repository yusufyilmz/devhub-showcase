import type { PageForgePageDraft, PageForgeSectionTheme } from "@internal/types/page";

import { pageEditor } from "../../document/pages/editor";
import type { DraftHistory } from "../../document/sections/history";

type Section = PageForgePageDraft["sections"][number];
export type Edit = { section: Section; theme?: PageForgeSectionTheme; blockId?: string };

/** Everything that differs between the simple editor and the detailed one. */
export function editorMode({
  simple,
  page,
  history,
  session,
  original,
  unfinished,
}: {
  simple: boolean;
  page: PageForgePageDraft;
  history: DraftHistory<PageForgePageDraft>;
  session?: DraftHistory<Edit>;
  /** The open section as the detailed editor first showed it. */
  original?: Edit;
  unfinished: boolean;
}) {
  if (simple) {
    const selection = readOpenedSection(page, session?.present, unfinished);
    return { sectionChanged: unfinished, selection, separate: false, steps: history };
  }
  const selection = session?.present;
  // Undo restores immutable snapshots, but the history limit can evict the original.
  const sectionChanged =
    selection?.section !== original?.section || selection?.theme !== original?.theme;
  return { sectionChanged, selection, separate: !!selection, steps: session ?? history };
}

/**
 * The simple editor keeps no separate copy of the open section: it reads the page, unless the
 * panel holds a value the page cannot accept yet. A removed section closes itself.
 */
function readOpenedSection(page: PageForgePageDraft, opened?: Edit, unfinished?: boolean) {
  if (!opened || unfinished) return opened;
  const section = page.sections.find((item) => item.id === opened.section.id);
  if (!section) return undefined;
  const theme = pageEditor.placementFor(page, section.id)?.presentation.theme;
  return { blockId: opened.blockId, section, theme };
}
