"use client";

import { SectionContentEditor } from "../../../editors/content-editor";
import { editorPanelStyles } from "../../../editors/styles";
import { EditorField } from "../../../forms";
import type { SectionEditorProps } from "../../types";

export function AwardsSectionEditor({ section, onChange, ...props }: SectionEditorProps) {
  return (
    <>
      <SectionContentEditor {...props} onChange={onChange} section={section} type="awards" />
      {section.options?.layout === "awards-certifications" && (
        <fieldset className={editorPanelStyles.panel}>
          <legend className={editorPanelStyles.legend}>Certification and license details</legend>
          <p className={editorPanelStyles.description}>
            Enter each issuer in Item details, the issue date in Date or period, and optional
            credential references in Features or bullet points.
          </p>
          {section.items.map((item) => (
            <EditorField
              key={item.id}
              label={`Expiry or renewal for ${item.title}`}
              onChange={(value) =>
                onChange({
                  ...section,
                  items: section.items.map((entry) =>
                    entry.id === item.id ? { ...entry, value } : entry,
                  ),
                })
              }
              value={item.value ?? ""}
            />
          ))}
        </fieldset>
      )}
    </>
  );
}
