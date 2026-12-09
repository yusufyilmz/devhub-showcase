"use client";

import { SectionContentEditor } from "../../../../editors/content-editor";
import { EditorField } from "../../../../forms";
import type { SectionEditorProps } from "../../../types";

export function AboutSectionEditor(props: SectionEditorProps) {
  const { section, onChange } = props;
  const [lead, ...details] = section.items;
  return (
    <>
      <SectionContentEditor {...props} type="about" />
      {section.options?.layout === "about-editorial" && !section.source && lead && (
        <EditorField
          hint="Appears below the first item’s cover image."
          label="Featured work caption"
          onChange={(value) => onChange({ ...section, items: [{ ...lead, value }, ...details] })}
          value={lead.value ?? ""}
        />
      )}
    </>
  );
}
