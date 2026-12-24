import type { ReactNode } from "react";

import { useMessages } from "@internal/config/i18n/react";
import { Button } from "@mystudio/ui/button";
import { ArrowLeft, Redo2, Undo2 } from "@mystudio/ui/icons";

export function BuilderHeader({
  pageTitle,
  siteHref,
  simple,
  editing,
  unfinished,
  advanced,
  simpleView,
  busy,
  steps,
  step,
  finish,
  children,
}: {
  pageTitle: string;
  siteHref: string;
  simple: boolean;
  /** A section is open. */
  editing: boolean;
  /** The simple editor's panel holds a value the page cannot accept yet. */
  unfinished: boolean;
  /** The simple editor is showing every tool. */
  advanced: boolean;
  simpleView: () => void;
  busy: boolean;
  steps: { past: readonly unknown[]; future: readonly unknown[] };
  step: (direction: "undo" | "redo") => void;
  finish: (apply: boolean) => void;
  children: ReactNode;
}) {
  // The detailed editor changes a section apart from the page and ends with Cancel or Done.
  const separate = editing && !simple;
  const t = useMessages().studio.sectionTools.simpleEditor;
  return (
    <header className="flex flex-wrap items-center gap-sm">
      <Button aria-label="Back to Site Builder" href={siteHref} variant="link">
        <ArrowLeft /> <span>Site Builder</span>
      </Button>
      <h1 className="mr-auto text-xl font-semibold">
        {separate ? "Section design" : "Page design"} · {pageTitle}
      </h1>
      <Button
        aria-label="Undo"
        disabled={busy || !(unfinished || steps.past.length)}
        onClick={() => step("undo")}
        presentation="icon"
        variant="outline"
      >
        <Undo2 />
      </Button>
      <Button
        aria-label="Redo"
        disabled={busy || !steps.future.length}
        onClick={() => step("redo")}
        presentation="icon"
        variant="outline"
      >
        <Redo2 />
      </Button>
      {separate && (
        <>
          <Button onClick={() => finish(false)} variant="outline">
            Cancel
          </Button>
          <Button onClick={() => finish(true)}>Done</Button>
        </>
      )}
      {simple && editing && (
        <Button onClick={() => finish(false)} variant="outline">
          {t.backToPage}
        </Button>
      )}
      {simple && advanced && (
        <Button onClick={simpleView} variant="outline">
          {t.simpleView}
        </Button>
      )}
      {children}
    </header>
  );
}
