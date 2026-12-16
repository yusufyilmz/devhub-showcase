"use client";

import { EditorField } from "../../PortfolioFields";
import type { SectionEditorProps } from "../../sections/types";
import { SectionContentEditor } from "./SectionContentEditor";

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
