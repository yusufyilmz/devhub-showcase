"use client";

import { type KeyboardEvent, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import { Button } from "@mystudio/ui/button";
import { Input } from "@mystudio/ui/input";

import type { CopyField } from "../../document/sections/copy-fields";
import { type InlineAnchor, InlinePopover } from "./InlinePopover";

export type InlineTextEditorProps = {
  field: CopyField;
  anchor: InlineAnchor;
  apply: (value: string) => void;
  close: () => void;
};

export function InlineTextEditor({ field, anchor, apply, close }: InlineTextEditorProps) {
  const t = useMessages().studio.sectionTools.inlineEditing;
  const [value, setValue] = useState(field.value);
  const tooLong = value.length > field.max;
  const invalid = tooLong || (!!field.required && !value.trim());

  function submit() {
    if (invalid) return;
    if (value !== field.value) apply(value);
    close();
  }
  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
    if (event.shiftKey && field.multiline) return;
    event.preventDefault();
    submit();
  }

  return (
    <InlinePopover anchor={anchor} close={close} title={field.label}>
      <Input
        aria-invalid={invalid}
        aria-label={field.label}
        maxLength={field.max}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={onKeyDown}
        rows={field.multiline ? 4 : 2}
        textarea
        value={value}
      />
      {invalid && (
        <p className="text-destructive text-xs" role="alert">
          {tooLong ? t.tooLong.replace("{max}", String(field.max)) : t.required}
        </p>
      )}
      <div className="flex justify-end gap-xs">
        <Button onClick={close} size="sm" variant="ghost">
          {t.cancel}
        </Button>
        <Button disabled={invalid} onClick={submit} size="sm">
          {t.apply}
        </Button>
      </div>
    </InlinePopover>
  );
}
