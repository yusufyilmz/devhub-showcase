import styles from "./playground.module.css";

import { useId, useRef, useState } from "react";

import {
  blockFields,
  type CopyField,
  headingFields,
  regionFields,
} from "@internal/pageforge/sections";
import type { PageForgeSectionDraft, PageForgeSectionNode } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { ChevronRight, Trash2 } from "@mystudio/ui/icons";
import { Input } from "@mystudio/ui/input";

import { allocate } from "./fixtures";
import { type Edit, parts, partTitle } from "./parts";

// Keep incomplete input in the field. The page history groups valid edits until the field loses focus.
function Field({ field, edit }: { field: CopyField; edit: Edit }) {
  const { label, value, max, multiline, required, command } = field;
  const [raw, setRaw] = useState<string>();
  const gesture = useRef("");
  const id = useId();
  const empty = required && raw !== undefined && !raw.trim();
  const input = {
    "aria-invalid": !!empty,
    "aria-label": label,
    id,
    maxLength: max,
    onBlur: () => setRaw(undefined),
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const text = event.target.value;
      setRaw(text);
      if (required && !text.trim()) return;
      edit(command(text), {
        field: label,
        gesture: gesture.current,
        kind: "text",
        target: id,
      });
    },
    onFocus: () => {
      gesture.current = allocate();
    },
    required,
    value: raw ?? value ?? "",
  };
  return (
    <label className="grid gap-xs text-xs font-medium" htmlFor={id}>
      {label}
      {multiline ? <Input rows={4} textarea {...input} /> : <Input {...input} />}
      {empty && (
        <span className="text-muted-foreground">
          Enter a value or leave to keep the previous one.
        </span>
      )}
    </label>
  );
}

type SectionFieldsProps = {
  section: PageForgeSectionDraft;
  edit: Edit;
  choose: (id: string) => void;
  clear: () => void;
};
export function SectionFields({ section, edit, choose, clear }: SectionFieldsProps) {
  const { header, content, cover, footer } = section.document;
  const fields = headingFields(section.document);
  return (
    <>
      <div className="grid gap-sm">
        {header?.eyebrow && <Field edit={edit} field={fields.eyebrow} />}
        <Field edit={edit} field={fields.title} />
        <Field edit={edit} field={fields.description} />
      </div>
      {(content.length > 0 || footer || cover) && (
        <div className="grid gap-xs">
          <h3 className="text-sm font-semibold">In this section</h3>
          {cover && (
            <button className={styles.result} onClick={() => choose("cover")} type="button">
              Cover
              <ChevronRight className="size-4" />
            </button>
          )}
          {parts(content).map(({ node, parentId }) =>
            node.kind === "group" ? (
              <div
                className="flex items-center justify-between text-xs text-muted-foreground"
                key={node.id}
              >
                <span className="capitalize">
                  {node.layout} · {node.children.length} items
                </span>
                <Button
                  aria-label="Remove layout group"
                  onClick={() => edit({ id: node.id, type: "remove" })}
                  presentation="icon"
                  size="sm"
                  variant="ghost"
                >
                  <Trash2 />
                </Button>
              </div>
            ) : (
              <button
                className={styles.result}
                data-child={!!parentId}
                key={node.id}
                onClick={() => choose(node.id)}
                type="button"
              >
                <span className="truncate">{partTitle(node)}</span>
                <ChevronRight className="size-4 shrink-0" />
              </button>
            ),
          )}
          {footer && (
            <button className={styles.result} onClick={() => choose("footer")} type="button">
              Footer
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      )}
      <Button onClick={clear} size="sm" variant="ghost">
        Clear section
      </Button>
    </>
  );
}

export function RegionFields({
  section,
  part,
  edit,
}: {
  section: PageForgeSectionDraft;
  part: string;
  edit: Edit;
}) {
  return regionFields(section.document, part).map((field) => (
    <Field edit={edit} field={field} key={field.label} />
  ));
}

export function BlockFields({ node, edit }: { node: PageForgeSectionNode; edit: Edit }) {
  return blockFields(node).map((field) => <Field edit={edit} field={field} key={field.label} />);
}
