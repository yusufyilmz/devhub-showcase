"use client";

import type { SectionEditorProps } from "../../sections/types";
import { SectionContentEditor } from "./SectionContentEditor";

export function TextSectionEditor(props: SectionEditorProps) {
  return (
    <>
      {props.section.options?.layout === "text-pull-quote" && (
        <p className="text-sm text-muted-foreground">
          Add the passage first and use the second item for the pull quote.
        </p>
      )}
      <SectionContentEditor {...props} type="text" />
    </>
  );
}
